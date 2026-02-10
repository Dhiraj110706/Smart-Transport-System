//package com.transport.backend.controller;
//
//import com.transport.backend.algorithms.*;
//import com.transport.backend.model.*;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.*;
//
//@RestController
//@RequestMapping("/api")
//@CrossOrigin(origins = "http://localhost:5173")
//public class TransportController {
//
//    private Graph cityGraph = new Graph();
//
//    // 1️⃣ Create city graph
//    @PostMapping("/graph")
//    public String createGraph(@RequestBody Map<String, Object> request) {
//
//        int vertices = (int) request.get("vertices");
//        List<Map<String, Object>> edgesData =
//                (List<Map<String, Object>>) request.get("edges");
//
//        List<Edge> edges = new ArrayList<>();
//        for (Map<String, Object> e : edgesData) {
//            Edge edge = new Edge();
//            edge.from = (int) e.get("from");
//            edge.to = (int) e.get("to");
//            edge.weight = (int) e.get("weight");
//            edges.add(edge);
//        }
//
//        cityGraph.buildGraph(vertices, edges);
//        return "City graph created successfully";
//    }
//
//    // 2️⃣ Shortest route for passenger
////    @PostMapping("/route")
////    public Map<String, Object> findRoute(@RequestBody Map<String, Integer> request) {
////
////        int source = request.get("source");
////        int destination = request.get("destination");
////
////        int[][] allPairs = FloydWarshall.compute(cityGraph.getAdjMatrix());
////        int[] dist = Dijkstra.shortestPath(allPairs, source);
////
////        Map<String, Object> response = new HashMap<>();
////        response.put("shortestDistance", dist[destination]);
////        return response;
////    }
////    @PostMapping("/route")
////    public Map<String, Object> findRoute(@RequestBody Map<String, Integer> request) {
////
////        int source = request.get("source");
////        int destination = request.get("destination");
////
////        int n = cityGraph.getAdjMatrix().length;
////
////        if (source < 0 || destination < 0 || source >= n || destination >= n) {
////            throw new IllegalArgumentException("Invalid node index");
////        }
////
////        int[][] allPairs = FloydWarshall.compute(cityGraph.getAdjMatrix());
////        return Dijkstra.shortestPathWithRoute(allPairs, source, destination);
////    }
//
//    @PostMapping("/route")
//    public Map<String, Object> findRoute(@RequestBody Map<String, Integer> request) {
//
//        int source = request.get("source");
//        int destination = request.get("destination");
//
//        int[][] allPairs = FloydWarshall.compute(cityGraph.getAdjMatrix());
//
//        return Dijkstra.shortestPathWithAnimation(allPairs, source, destination);
//    }
//
//
//    // 3️⃣ Bus scheduling
//    @PostMapping("/schedule")
//    public List<Activity> scheduleBuses(@RequestBody List<Activity> buses) {
//        return ActivitySelection.select(buses);
//    }
//    @GetMapping("/floyd")
//    public int[][] getFloydMatrix() {
//        return graphService.getFloydMatrix();
//    }
//
//}
package com.transport.backend.controller;

import com.transport.backend.algorithms.Dijkstra;
import com.transport.backend.algorithms.FloydWarshall;
import com.transport.backend.model.Edge;
import com.transport.backend.model.Graph;
import com.transport.backend.model.GraphRequest;
import org.springframework.web.bind.annotation.*;
import com.transport.backend.model.Activity ;
import java.util.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class TransportController {

    private Graph graph;
    private int[][] floydMatrix; // 🔥 STORE FLOYD RESULT

    // -------------------------------
    // CREATE GRAPH
    // -------------------------------
    @PostMapping("/graph")
    public String createGraph(@RequestBody GraphRequest request) {
        graph = new Graph(request.vertices);
        graph.buildGraph(request.vertices, request.edges);

        // 🔥 Run Floyd–Warshall ONCE
        floydMatrix = FloydWarshall.compute(graph.getAdjMatrix());

        return "Graph created successfully";
    }

    // -------------------------------
    // FIND ROUTE (DIJKSTRA)
    // -------------------------------
    @PostMapping("/route")
    public Map<String, Object> findRoute(@RequestBody Map<String, Integer> body) {
        int source = body.get("source");
        int destination = body.get("destination");

        return Dijkstra.shortestPathWithAnimation(
                graph.getAdjMatrix(),
                source,
                destination
        );
    }

    // -------------------------------
// BUS SCHEDULING (Activity Selection)
// -------------------------------
    @PostMapping("/schedule")
    public List<Activity> scheduleBuses(@RequestBody List<Activity> routes) {

        // sort by end time
        routes.sort(Comparator.comparingInt(r -> r.end));

        List<Activity> selected = new ArrayList<>();

        int lastEnd = -1;

        for (Activity r : routes) {
            if (r.start >= lastEnd) {
                selected.add(r);
                lastEnd = r.end;
            }
        }

        return selected;
    }

    // -------------------------------
    // 🔥 FLOYD MATRIX PREVIEW API
    // -------------------------------
    @GetMapping("/floyd")
    public int[][] getFloydMatrix() {
        return floydMatrix;
    }
}
