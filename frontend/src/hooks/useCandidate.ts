import {useCandidatesData} from "./useCandidatesData.ts";
import {useAppSelector} from "../store/hooks.ts";
import {selectCandidateById, selectCandidateLessons} from "../store/candidatesSelectors.ts";
import {useMemo} from "react";
import type {LessonSummary} from "../components/candidates/CandidateLessons.tsx";

export function useCandidate(id: number) {
    const { status, error, retry} = useCandidatesData({withLessons: true});

    const candidate = useAppSelector((state) => selectCandidateById(state, id));
    const lessons = useAppSelector((state) => selectCandidateLessons(state, id));


    const summary = useMemo<LessonSummary>(
        () =>
            lessons.reduce(
                (sum, lesson) => {
                    const lessonStatus = lesson.status ?? "scheduled";
                    if (lessonStatus === "completed") {
                        sum.completed++;
                        sum.drivenMinutes += lesson.durationMinutes;
                    } else if (lessonStatus === "scheduled") {
                        sum.scheduled++;
                    }
                    return sum;
                },
                { completed: 0, scheduled: 0, drivenMinutes: 0 },
            ),
        [lessons],
    );

    return { candidate, lessons, summary, status, error, retry };
}