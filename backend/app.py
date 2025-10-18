from flask import Flask, jsonify, request
from flask_cors import CORS
import pandas as pd
import numpy as np

app = Flask(__name__)
CORS(app)

# Load sample play-by-play like data
# Columns:
# game_id, week, offense, defense, passer, down, distance, yards_gained, play_type, pressure, pass_result
# pass_result in {complete, incomplete, sack, interception, td}
df = pd.read_csv("sample_pbp.csv")

# Simple EPA model (toy for demo, not a real model)
# We'll approximate Expected Points Added per play using down, distance, and yards_gained.
# This is purely illustrative.
def toy_epa_per_play(row):
    base = 0.0
    # down weight
    if row["down"] == 1:
        base += 0.2
    elif row["down"] == 2:
        base += 0.0
    elif row["down"] == 3:
        base -= 0.2
    elif row["down"] == 4:
        base -= 0.5
    # yards effect
    base += 0.05 * row["yards_gained"]
    # completion bonus
    if row["pass_result"] == "td":
        base += 4.0
    elif row["pass_result"] == "interception":
        base -= 3.0
    elif row["pass_result"] == "sack":
        base -= 1.5
    elif row["pass_result"] == "complete":
        base += 0.3
    elif row["pass_result"] == "incomplete":
        base -= 0.1
    # distance situational
    if row["distance"] >= 8 and row["down"] in [3, 4]:
        base -= 0.2
    return base

df["epa"] = df.apply(toy_epa_per_play, axis=1)

def pressure_adj_completion_rate(sub):
    attempts = ((sub["play_type"] == "pass") & (sub["pass_result"].isin(["complete", "incomplete", "interception"])))
    if attempts.sum() == 0:
        return np.nan
    completions = ((sub["play_type"] == "pass") & (sub["pass_result"] == "complete")).sum()
    raw = completions / attempts.sum()
    # Pressure adjustment: add small credit if pressured
    pressured = sub[sub["pressure"] == 1]
    attempts_p = ((pressured["play_type"] == "pass") & (pressured["pass_result"].isin(["complete", "incomplete", "interception"]))).sum()
    comps_p = ((pressured["play_type"] == "pass") & (pressured["pass_result"] == "complete")).sum()
    if attempts_p > 0:
        raw += 0.05 * (comps_p / attempts_p)  # small bump for performing under pressure
    return raw

def summarize_qb(sub):
    attempts = ((sub["play_type"] == "pass") & (sub["pass_result"].isin(["complete", "incomplete", "interception"]))).sum()
    comps = ((sub["play_type"] == "pass") & (sub["pass_result"] == "complete")).sum()
    sacks = (sub["pass_result"] == "sack").sum()
    ints = (sub["pass_result"] == "interception").sum()
    tds = (sub["pass_result"] == "td").sum()
    epa_play = sub["epa"].mean() if len(sub) else np.nan
    pacr = pressure_adj_completion_rate(sub)
    return {
        "passer": sub["passer"].iloc[0],
        "attempts": int(attempts),
        "completions": int(comps),
        "sacks": int(sacks),
        "interceptions": int(ints),
        "tds": int(tds),
        "epa_per_play": None if pd.isna(epa_play) else float(round(epa_play, 3)),
        "pressure_adj_comp_rate": None if pd.isna(pacr) else float(round(100 * pacr, 2)),
    }

def apply_filters(frame, third_down=None, blitz=None):
    out = frame.copy()
    if third_down is not None:
        if third_down:
            out = out[out["down"] == 3]
        else:
            out = out[out["down"] != 3]
    if blitz is not None:
        # Use 'pressure' as proxy for blitz for demo purposes
        if blitz:
            out = out[out["pressure"] == 1]
        else:
            out = out[out["pressure"] == 0]
    return out

@app.get("/api/qb")
def qb_list():
    # Optional filters
    third_down = request.args.get("third_down")
    blitz = request.args.get("blitz")
    third_down = None if third_down is None else third_down.lower() == "true"
    blitz = None if blitz is None else blitz.lower() == "true"

    sub = apply_filters(df, third_down=third_down, blitz=blitz)
    out = []
    for passer, g in sub.groupby("passer"):
        out.append(summarize_qb(g))
    out.sort(key=lambda x: (x["epa_per_play"] if x["epa_per_play"] is not None else -999), reverse=True)
    return jsonify(out)

@app.get("/api/qb/compare")
def qb_compare():
    names = request.args.get("names", "")
    names = [n.strip() for n in names.split(",") if n.strip()]
    third_down = request.args.get("third_down")
    blitz = request.args.get("blitz")
    third_down = None if third_down is None else third_down.lower() == "true"
    blitz = None if blitz is None else blitz.lower() == "true"

    sub = df[df["passer"].isin(names)]
    sub = apply_filters(sub, third_down=third_down, blitz=blitz)

    out = []
    for passer, g in sub.groupby("passer"):
        out.append(summarize_qb(g))
    out.sort(key=lambda x: x["passer"])
    return jsonify(out)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=True)
