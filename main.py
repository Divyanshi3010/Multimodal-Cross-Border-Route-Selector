# main.py
"""
Main File with verbose outputs.
"""
import networkx as nx
from graph_data import RouteGraph
from optimizer import MultiObjectiveAStar
from visualizer import GraphVisualizer


def print_nodes(G):
    print("\nAvailable States:")
    for n in G.nodes:
        print(f" • {n} ({G.nodes[n]['country']})")


def ask_priorities():
    print("\nSelect priorities (examples: time,cost or time,carbon):")
    raw = input("Priorities: ").strip().lower().replace(" ", "")
    return raw.split(",")


def show_results(title, path, t, c, co2):
    print(f"\n=== {title} ===")
    print("Path:", " -> ".join(path))
    print("Total Time:", t)
    print("Total Cost:", c)
    print("Total CO2:", co2)


def main():
    rg = RouteGraph()
    G = rg.build_graph()
    print_nodes(G)

    start = input("\nEnter source state: ").strip()
    goal = input("Enter destination state: ").strip()

    prios = ask_priorities()

    print("\nRunning Multi-Objective A*...")
    opt = MultiObjectiveAStar(G)

    result = opt.run(start, goal, prios)
    if not result:
        print("No path found.")
        return

    best_path, t, c, co2, score = result
    show_results("Optimized Multi-Objective Route", best_path, t, c, co2)

    gv = GraphVisualizer(G)
    gv.draw_to_bytes(best_path)


    print("\nShow single-objective routes?")
    print("1) Fastest route (time)")
    print("2) Cheapest route (cost)")
    print("3) Greenest route (carbon)")
    print("4) Exit")
    ch = input("Choice: ").strip()

    params = {"1": "time", "2": "cost", "3": "carbon"}

    if ch in params:
        param = params[ch]
        r = opt.single_objective(start, goal, param)
        if r:
            p, t, c, co2 = r
            title = f"Lowest {param.capitalize()} Route"
            show_results(title, p, t, c, co2)
            gv.draw(p)


if __name__ == "__main__":
    main()
