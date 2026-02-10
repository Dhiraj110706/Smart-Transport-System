package com.transport.backend.model;

import java.util.List;

public class GraphRequest {

    public int vertices;
    public List<Edge> edges;

    // empty constructor required by Spring
    public GraphRequest() {
    }
}
