package com.transport.backend.algorithms;

import com.transport.backend.model.Activity;
import java.util.*;

public class ActivitySelection {

    public static List<Activity> select(List<Activity> activities) {
        activities.sort(Comparator.comparingInt(a -> a.end));

        List<Activity> result = new ArrayList<>();
        int lastEnd = -1;

        for (Activity a : activities) {
            if (a.start >= lastEnd) {
                result.add(a);
                lastEnd = a.end;
            }
        }
        return result;
    }
}
