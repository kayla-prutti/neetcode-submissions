class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses: number, prerequisites: number[][]): boolean {
        // Create indegree 
        const indegree = new Array(numCourses).fill(0);
        // Create a graph using a Map
        const graph = new Map<number, number[]>();

        for(const [course, prereq] of prerequisites){
            indegree[course]++;

            const neighbors = graph.get(prereq) ?? [];
            neighbors.push(course);
            graph.set(prereq, neighbors);
        }
        // Create a queue
        const queue: number[] = [];

        for(let i=0; i<numCourses; i++){
            if(indegree[i] === 0){
                queue.push(i);
            }
        }
        // Process the queue
        let completed = 0;

        while (queue.length > 0){
            const course = queue.shift()!;
            completed++;

            const neighbors = graph.get(course) ?? [];

            for(const neighbor of neighbors){
                indegree[neighbor]--;

                if(indegree[neighbor] === 0){
                    queue.push(neighbor);
                }
            }
        }
        // Return the result
        return completed === numCourses;
    }
}
