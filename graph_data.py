# graph_data.py
"""
Graph Data and Graph Class
Multimodal, undirected graph with countries and states inside each country.
"""

import networkx as nx


class RouteGraph:
    def __init__(self):
        # Undirected for bidirectional travel
        self.G = nx.Graph()

    def add_state(self, name, country):
        """Add state node with country metadata."""
        self.G.add_node(name, country=country)

    def add_route(self, s1, s2, mode, time, cost, carbon):
        """Add a multimodal edge between two states."""
        if not self.G.has_edge(s1, s2):
            self.G.add_edge(s1, s2, routes=[])

        self.G[s1][s2]["routes"].append({
            "mode": mode,
            "time": time,
            "cost": cost,
            "carbon": carbon
        })

    def build_graph(self):
        """
        Countries and states:
        
        India: Mumbai, Delhi
        UAE: Dubai, Abu Dhabi
        Oman: Muscat, Salalah
        Iran: Tehran, Shiraz
        Saudi Arabia: Riyadh, Jeddah
        """

        states = {
            "India": ["Mumbai", "Delhi"],
            "UAE": ["Dubai", "Abu Dhabi"],
            "Oman": ["Muscat", "Salalah"],
            "Iran": ["Tehran", "Shiraz"],
            "Saudi Arabia": ["Riyadh", "Jeddah"]
        }

        # Add states
        for country, subnodes in states.items():
            for s in subnodes:
                self.add_state(s, country)

        # Add internal routes (shorter distances)
        internal_edges = [
            ("Mumbai", "Delhi"),
            ("Dubai", "Abu Dhabi"),
            ("Muscat", "Salalah"),
            ("Tehran", "Shiraz"),
            ("Riyadh", "Jeddah")
        ]

        for a, b in internal_edges:
            self.add_route(a, b, "road", 10, 20, 5)
            self.add_route(a, b, "air", 2, 40, 15)

        # International routes
        # India <-> UAE
        self.add_route("Mumbai", "Dubai", "air", 4, 200, 40)
        self.add_route("Mumbai", "Dubai", "sea", 72, 50, 15)
        self.add_route("Delhi", "Abu Dhabi", "air", 3, 180, 35)

        # UAE <-> Oman
        self.add_route("Dubai", "Muscat", "road", 5, 25, 12)
        self.add_route("Abu Dhabi", "Salalah", "air", 2, 120, 25)

        # Oman <-> Iran
        self.add_route("Muscat", "Tehran", "air", 3, 160, 30)
        self.add_route("Salalah", "Shiraz", "sea", 56, 35, 12)

        # Iran <-> Saudi
        self.add_route("Tehran", "Riyadh", "air", 3, 180, 50)
        self.add_route("Shiraz", "Jeddah", "sea", 42, 55, 20)

        # UAE <-> Saudi
        self.add_route("Dubai", "Riyadh", "air", 2, 150, 45)
        self.add_route("Abu Dhabi", "Jeddah", "air", 3, 160, 50)

        return self.G
