# optimizer.py
"""
Multi-Objective A* Optimizer
Handles multiple modes per edge and returns total metrics.
"""

import heapq


class MultiObjectiveAStar:
    def __init__(self, graph):
        self.G = graph

    def compute_weight(self, prios):
        weight = {"time": 1, "cost": 1, "carbon": 1}
        for key in weight:
            if key not in prios:
                weight[key] = 0
        return weight

    def route_score(self, route, w):
        return (
            w["time"] * route["time"] +
            w["cost"] * route["cost"] +
            w["carbon"] * route["carbon"]
        )

    def run(self, start, goal, priorities):
        w = self.compute_weight(priorities)
        pq = []

        # cost, time, carbon, current node, path
        heapq.heappush(pq, (0, 0, 0, 0, start, []))
        visited = set()

        while pq:
            score, t_sum, c_sum, co2_sum, node, path = heapq.heappop(pq)

            if node in visited:
                continue
            visited.add(node)
            new_path = path + [node]

            if node == goal:
                return new_path, t_sum, c_sum, co2_sum, score

            for nbr in self.G.neighbors(node):
                for route in self.G[node][nbr]["routes"]:
                    add_score = self.route_score(route, w)
                    heapq.heappush(
                        pq,
                        (
                            score + add_score,
                            t_sum + route["time"],
                            c_sum + route["cost"],
                            co2_sum + route["carbon"],
                            nbr,
                            new_path
                        )
                    )
        return None

    def single_objective(self, start, goal, param):
        pq = []
        heapq.heappush(pq, (0, 0, 0, 0, start, []))
        visited = set()

        while pq:
            val, t_sum, c_sum, co2_sum, node, path = heapq.heappop(pq)

            if node in visited:
                continue
            visited.add(node)
            new_path = path + [node]

            if node == goal:
                return new_path, t_sum, c_sum, co2_sum

            for nbr in self.G.neighbors(node):
                for route in self.G[node][nbr]["routes"]:
                    metric = route[param]
                    heapq.heappush(
                        pq,
                        (
                            val + metric,
                            t_sum + route["time"],
                            c_sum + route["cost"],
                            co2_sum + route["carbon"],
                            nbr,
                            new_path
                        )
                    )

        return None
