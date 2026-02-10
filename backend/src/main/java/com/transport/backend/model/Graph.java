package com.transport.backend.model;

import java.util.Arrays;
import java.util.List;

public class Graph {

    private int vertices;
    private int[][] adjMatrix;

    public Graph() {}

    public Graph(int vertices) {
        this.vertices = vertices;
        adjMatrix = new int[vertices][vertices];

        for (int i = 0; i < vertices; i++) {
            Arrays.fill(adjMatrix[i], 99999);
            adjMatrix[i][i] = 0;
        }
    }

    public void buildGraph(int vertices, List<Edge> edges) {
        this.vertices = vertices;
        adjMatrix = new int[vertices][vertices];

        for (int i = 0; i < vertices; i++) {
            Arrays.fill(adjMatrix[i], 99999);
            adjMatrix[i][i] = 0;
        }

        for (Edge e : edges) {
            int u = e.from;
            int v = e.to;
            int w = e.weight;

            // 🔥 Always keep MINIMUM weight edge
            if (w < adjMatrix[u][v]) {
                adjMatrix[u][v] = w;
                adjMatrix[v][u] = w;
            }
        }

    }

    public int[][] getAdjMatrix() {
        return adjMatrix;
    }
}
