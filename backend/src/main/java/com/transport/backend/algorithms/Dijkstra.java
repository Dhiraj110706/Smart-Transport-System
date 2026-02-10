package com.transport.backend.algorithms;

import java.util.*;

public class Dijkstra {

    private static final int INF = 2147483647;

    // --------------------------------------------------
    // BASIC SHORTEST PATH (distance array only)
    // --------------------------------------------------
    public static int[] shortestPath(int[][] graph, int src) {
        int V = graph.length;
        int[] dist = new int[V];
        boolean[] visited = new boolean[V];

        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[src] = 0;

        for (int i = 0; i < V - 1; i++) {
            int u = minDistance(dist, visited);
            if (u == -1) break;

            visited[u] = true;

            for (int v = 0; v < V; v++) {
                if (!visited[v]
                        && graph[u][v] != INF
                        && dist[u] != Integer.MAX_VALUE
                        && dist[u] + graph[u][v] < dist[v]) {

                    dist[v] = dist[u] + graph[u][v];
                }
            }
        }
        return dist;
    }

    // --------------------------------------------------
    // SHORTEST PATH + FULL ROUTE (NO COMPRESSION)
    // --------------------------------------------------
    public static Map<String, Object> shortestPathWithRoute(
            int[][] graph, int src, int dest) {

        Result result = runDijkstra(graph, src);

        List<Integer> path = buildPath(result.parent, src, dest);

        Map<String, Object> res = new HashMap<>();
        res.put("distance", result.dist[dest]);
        res.put("path", path);

        return res;
    }

    // --------------------------------------------------
    // SHORTEST PATH + ROUTE + ANIMATION STEPS
    // --------------------------------------------------
    public static Map<String, Object> shortestPathWithAnimation(
            int[][] graph, int src, int dest) {

        int V = graph.length;
        int[] dist = new int[V];
        int[] parent = new int[V];
        boolean[] visited = new boolean[V];

        Arrays.fill(dist, Integer.MAX_VALUE);
        Arrays.fill(parent, -1);
        dist[src] = 0;

        List<Map<String, Object>> steps = new ArrayList<>();
        boolean destinationReached = false;

        // 🔹 FULL DIJKSTRA RUN
        for (int i = 0; i < V - 1; i++) {
            int u = minDistance(dist, visited);
            if (u == -1) break;

            visited[u] = true;

            // 🔥 ANIMATION STEP (ONLY UNTIL DEST)
            if (!destinationReached) {
                steps.add(Map.of(
                        "currentNode", u,
                        "distances", dist.clone()
                ));
            }

            if (u == dest) {
                destinationReached = true; // stop animation, not calculation
            }

            for (int v = 0; v < V; v++) {
                if (!visited[v]
                        && graph[u][v] != 99999
                        && dist[u] != Integer.MAX_VALUE
                        && dist[u] + graph[u][v] < dist[v]) {

                    dist[v] = dist[u] + graph[u][v];
                    parent[v] = u;
                }
            }
        }

        // 🔹 FULL PATH RECONSTRUCTION
        List<Integer> path = new ArrayList<>();
        for (int v = dest; v != -1; v = parent[v]) {
            path.add(v);
        }
        Collections.reverse(path);

        Map<String, Object> result = new HashMap<>();
        result.put("distance", dist[dest]);
        result.put("path", path);

        // 🔥 FINAL distances (table should show this)
        result.put("finalDistances", dist);

        // 🔥 animation steps (only till destination)
        result.put("steps", steps);

        return result;
    }



    // --------------------------------------------------
    // INTERNAL HELPER: run dijkstra once
    // --------------------------------------------------
    private static Result runDijkstra(int[][] graph, int src) {
        int V = graph.length;
        int[] dist = new int[V];
        int[] parent = new int[V];
        boolean[] visited = new boolean[V];

        Arrays.fill(dist, Integer.MAX_VALUE);
        Arrays.fill(parent, -1);
        dist[src] = 0;

        for (int i = 0; i < V - 1; i++) {
            int u = minDistance(dist, visited);
            if (u == -1) break;

            visited[u] = true;

            for (int v = 0; v < V; v++) {
                if (!visited[v]
                        && graph[u][v] != INF
                        && dist[u] != Integer.MAX_VALUE
                        && dist[u] + graph[u][v] < dist[v]) {

                    dist[v] = dist[u] + graph[u][v];
                    parent[v] = u;
                }
            }
        }

        return new Result(dist, parent);
    }

    // --------------------------------------------------
    // INTERNAL HELPER: build FULL path (no compression)
    // --------------------------------------------------
    private static List<Integer> buildPath(int[] parent, int src, int dest) {
        List<Integer> path = new ArrayList<>();

        int curr = dest;
        while (curr != -1) {
            path.add(curr);
            curr = parent[curr];
        }
        Collections.reverse(path);

        // safety: if src not reached
        if (path.isEmpty() || path.get(0) != src) {
            return Collections.emptyList();
        }

        return path;
    }

    // --------------------------------------------------
    private static int minDistance(int[] dist, boolean[] visited) {
        int min = Integer.MAX_VALUE, idx = -1;
        for (int i = 0; i < dist.length; i++) {
            if (!visited[i] && dist[i] < min) {
                min = dist[i];
                idx = i;
            }
        }
        return idx;
    }

    // --------------------------------------------------
    private static class Result {
        int[] dist;
        int[] parent;

        Result(int[] d, int[] p) {
            dist = d;
            parent = p;
        }
    }
}
