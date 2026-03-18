# visualizer.py (additions)
import io
import matplotlib
matplotlib.use("Agg")  # headless backend
import matplotlib.pyplot as plt
import networkx as nx



class GraphVisualizer:
    def __init__(self, graph):
        self.G = graph

    def _build_edge_labels(self):
        labels = {}
        for u, v, data in self.G.edges(data=True):
            routes = data["routes"]
            text_list = [f"{r['mode']} | T:{r['time']} C:{r['cost']} CO2:{r['carbon']}" for r in routes]
            labels[(u, v)] = "\n".join(text_list)
        return labels

    def draw_to_bytes(self, highlight_path=None):
        pos = nx.spring_layout(self.G, seed=42)
        fig = plt.figure(figsize=(14, 8))

        nx.draw(self.G, pos, with_labels=True, node_color="lightblue", node_size=1800, font_size=10)
        nx.draw_networkx_edges(self.G, pos, width=1.5)

        if highlight_path and len(highlight_path) > 1:
            edges = [(highlight_path[i], highlight_path[i+1]) for i in range(len(highlight_path)-1)]
            nx.draw_networkx_edges(self.G, pos, edgelist=edges, width=4, edge_color="red")

        edge_labels = self._build_edge_labels()
        nx.draw_networkx_edge_labels(self.G, pos, edge_labels=edge_labels, font_size=7, label_pos=0.5)

        plt.title("Cross-Border Multimodal Transportation Graph")
        plt.tight_layout()

        buf = io.BytesIO()
        fig.savefig(buf, format="png", dpi=150)
        plt.close(fig)
        return buf
