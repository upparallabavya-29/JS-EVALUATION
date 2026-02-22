/**
 * Q4. Implement a Sequential Task Runner (Using Timers + Promises)
 * function runSequential(tasks, delay)
 * 
 * Where tasks is an array of async functions.
 * 
 * Requirements:
 * a. Execute tasks one by one.
 * b. Wait delay milliseconds between tasks.
 * c. Stop execution if any task fails.
 * d. Return array of results.
 * e. Must not use forEach with async.
 */

async function runSequential(tasks, delay) {
    const results = [];

    
    for (let i = 0; i < tasks.length; i++) {
        try {
            const result = await tasks[i]();
            results.push(result);
            console.log(`Task ${i + 1} completed.`);


            if (i < tasks.length - 1) {
                await new Promise(resolve => setTimeout(resolve, delay));
            }
        } catch (error) {
            console.error(`Task ${i + 1} failed:`, error);
            
            throw new Error(`Sequential execution stopped at task ${i + 1} due to error.`);
        }
    }

    return results;
}

console.log("--- Q4: Sequential Task Runner Tests ---");

const createAsyncTask = (id, duration, shouldFail = false) => {
    return async () => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (shouldFail) {
                    reject(`Error in task ${id}`);
                } else {
                    resolve(`Result from task ${id}`);
                }
            }, duration);
        });
    };
};

const tasks = [
    createAsyncTask(1, 500),
    createAsyncTask(2, 300),
    createAsyncTask(3, 400)
];

console.log("Starting successful sequence...");
runSequential(tasks, 1000)
    .then(results => console.log("All tasks completed:", results))
    .catch(err => console.error("Sequence failed:", err.message))
    .then(() => {
        console.log("\nStarting sequence with failure...");
        const failingTasks = [
            createAsyncTask(1, 500),
            createAsyncTask(2, 300, true), 
            createAsyncTask(3, 400)        
        ];
        return runSequential(failingTasks, 1000);
    })
    .then(results => console.log("This should not be reached:", results))
    .catch(err => console.log("Sequence failed as expected:", err.message));
