package com.transport.backend.algorithms;

import java.util.List;

public class DijkstraStep {
    public int currentNode;
    public int[] distances;

    public DijkstraStep(int currentNode, int[] distances) {
        this.currentNode = currentNode;
        this.distances = distances;
    }
}
