class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses: number, prerequisites: number[][]): number[] {
        const indegree = new Array(numCourses).fill(0);
        const graph = new Map<number, number[]>();

        for(const [course, prereq] of prerequisites){
            indegree[course]++;

            const neighbors = graph.get(prereq) ?? [];
            neighbors.push(course);
            graph.set(prereq, neighbors);
        }

        const queue: number[] = [];

        for(let i=0; i<numCourses; i++){
            if(indegree[i] === 0){
                queue.push(i)
            }
        }

        const order: number[] = [];
        while(queue.length > 0){
            const course = queue.shift()!;
            order.push(course);

            const dependentCourses = graph.get(course) ?? [];

            for(const dependentCourse of dependentCourses){
                indegree[dependentCourse]--;

                if(indegree[dependentCourse] === 0){
                    queue.push(dependentCourse);
                }
            }
        }

        if(order.length === numCourses){
            return order
        }
        return [];
    }
}
