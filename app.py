# app.py
import io
from flask import Flask, request, jsonify, send_file
from flask_cors import CORS

from graph_data import RouteGraph
from optimizer import MultiObjectiveAStar
from visualizer import GraphVisualizer

app = Flask(__name__)
CORS(app)

# Build graph once and reuse
rg = RouteGraph()
G = rg.build_graph()
opt = MultiObjectiveAStar(G)

def to_route_result(idx, name, path, t, c, co2, is_pareto=False, score=None):
    # Simple score: lower totals = better score (scaled)
    # You can refine later with a proper normalization.
    s = 100
    if score is not None:
        s = max(0, min(100, int(100 - score)))  # invert composite score
    return {
        "id": idx,
        "routeName": name,
        "distance": f"{len(path)-1} hops",
        "time": f"{t} h",
        "cost": f"${c:.2f}",
        "carbon": f"{co2} kg CO₂",
        "score": s,
        "isPareto": bool(is_pareto),
        "path": path
    }

@app.post("/api/route/optimize")
def optimize():
    data = request.get_json(force=True) or {}
    source = (data.get("source") or "").strip()
    destination = (data.get("destination") or "").strip()
    priority_raw = (data.get("priority") or "").strip().lower().replace(" ", "")

    if not source or not destination or not priority_raw:
        return jsonify({"error": "source, destination, priority are required"}), 400

    prios = [p for p in priority_raw.split(",") if p in ("time", "cost", "carbon")]
    if not prios:
        return jsonify({"error": "priority must include one or more of: time,cost,carbon"}), 400

    result = opt.run(source, destination, prios)
    if not result:
        return jsonify({"error": "No path found"}), 404

    best_path, t, c, co2, score = result
    results = []
    results.append(to_route_result(1, "Optimal Balanced Route", best_path, t, c, co2, is_pareto=True, score=score))

    # single-objective variants
    singles = [
        ("Fastest Route", "time"),
        ("Most Economical", "cost"),
        ("Greenest Route", "carbon"),
    ]
    idx = 2
    for name, param in singles:
        r = opt.single_objective(source, destination, param)
        if r:
            p, tt, cc, co = r
            # Mark as Pareto true only if identical to best_path (naive indicator)
            results.append(to_route_result(idx, name, p, tt, cc, co, is_pareto=(p == best_path)))
            idx += 1

    # Build graph image URL that highlights the optimal path
    path_param = ",".join(best_path)
    graph_url = f"/api/graph.png?path={path_param}"

    payload = {
        "source": source,
        "destination": destination,
        "priorities": prios,
        "best": {
            "path": best_path,
            "time": t,
            "cost": c,
            "carbon": co2,
            "score": score
        },
        "results": results,
        "graph_image_url": graph_url
    }
    return jsonify(payload), 200

@app.get("/api/graph.png")
def graph_png():
    # Optional highlight path via ?path=A,B,C
    path_q = request.args.get("path")
    highlight = path_q.split(",") if path_q else None

    gv = GraphVisualizer(G)
    buf = gv.draw_to_bytes(highlight_path=highlight)
    buf.seek(0)
    return send_file(buf, mimetype="image/png")

if __name__ == "__main__":
    # Run on 5000 by default for Vite proxies, etc.
    app.run(host="0.0.0.0", port=5173, debug=True)
