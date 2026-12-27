// ===================================
// 1. SYNCHRONOUS VS ASYNCHRONOUS
// ===================================

const executionResult = document.getElementById("executionResult");

document.getElementById("syncButton").addEventListener("click", () => {
  executionResult.textContent = "";

  executionResult.textContent += "First task\n";
  executionResult.textContent += "Second task\n";
  executionResult.textContent += "Third task";
});

document.getElementById("asyncButton").addEventListener("click", () => {
  executionResult.textContent = "First task\n";

  setTimeout(() => {
    executionResult.textContent += "Second task\n";
  }, 1000);

  executionResult.textContent += "Third task";
});


// ===================================
// 2. CALLBACKS
// ===================================

function getUser(callback) {
  setTimeout(() => {
    const user = {
      name: "Yirgalem",
      profession: "Developer"
    };

    callback(user);
  }, 1000);
}

document.getElementById("callbackButton").addEventListener("click", () => {
  const result = document.getElementById("callbackResult");

  result.textContent = "Loading user...";

  getUser((user) => {
    result.textContent = `Name: ${user.name}, Profession: ${user.profession}`;
  });
});


// ===================================
// 3. setTimeout()
// ===================================

document.getElementById("timeoutButton").addEventListener("click", () => {
  const result = document.getElementById("timeoutResult");

  result.textContent = "Waiting for 2 seconds...";

  setTimeout(() => {
    result.textContent = "Two seconds completed!";
  }, 2000);
});


// ===================================
// 4. setInterval()
// ===================================

let counter = 0;
let intervalId = null;

const counterDisplay = document.getElementById("counter");

document.getElementById("startInterval").addEventListener("click", () => {
  if (intervalId !== null) return;

  intervalId = setInterval(() => {
    counter++;
    counterDisplay.textContent = counter;
  }, 1000);
});

document.getElementById("stopInterval").addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null;
});


// ===================================
// 5. PROMISES
// ===================================

function createPromise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Promise resolved successfully!");
    }, 1500);
  });
}

document.getElementById("promiseButton").addEventListener("click", () => {
  const result = document.getElementById("promiseResult");

  result.textContent = "Processing...";

  createPromise()
    .then((message) => {
      result.textContent = message;
    })
    .catch((error) => {
      result.textContent = error.message;
    })
    .finally(() => {
      console.log("Promise operation finished.");
    });
});


// ===================================
// 6. PROMISE CHAINING
// ===================================

function getNumber() {
  return Promise.resolve(10);
}

document.getElementById("chainButton").addEventListener("click", () => {
  const result = document.getElementById("chainResult");

  result.textContent = "Calculating...";

  getNumber()
    .then((number) => number * 2)
    .then((number) => number + 5)
    .then((number) => {
      result.textContent = `Final result: ${number}`;
    })
    .catch((error) => {
      result.textContent = error.message;
    });
});


// ===================================
// 7. ASYNC / AWAIT
// ===================================

function waitForMessage() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Async/Await completed successfully!");
    }, 1500);
  });
}

async function displayAsyncMessage() {
  const result = document.getElementById("asyncAwaitResult");

  result.textContent = "Loading...";

  const message = await waitForMessage();

  result.textContent = message;
}

document.getElementById("asyncAwaitButton").addEventListener(
  "click",
  displayAsyncMessage
);


// ===================================
// 8. ERROR HANDLING
// ===================================

async function testErrorHandling() {
  const result = document.getElementById("errorResult");

  try {
    result.textContent = "Checking...";

    throw new Error("Something went wrong!");

  } catch (error) {
    result.textContent = `Error: ${error.message}`;

  } finally {
    console.log("Error handling operation finished.");
  }
}

document.getElementById("errorButton").addEventListener(
  "click",
  testErrorHandling
);


// ===================================
// 9. FETCH API — GET USERS
// ===================================

async function fetchUsers() {
  const status = document.getElementById("usersStatus");
  const container = document.getElementById("usersContainer");

  status.textContent = "Loading users...";
  container.replaceChildren();

  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const users = await response.json();

    users.forEach((user) => {
      const card = document.createElement("article");
      card.className = "user-card";

      const name = document.createElement("h3");
      name.textContent = user.name;

      const email = document.createElement("p");
      email.textContent = `Email: ${user.email}`;

      const city = document.createElement("p");
      city.textContent = `City: ${user.address.city}`;

      card.append(name, email, city);
      container.appendChild(card);
    });

    status.textContent = `Successfully loaded ${users.length} users.`;

  } catch (error) {
    status.textContent = `Failed to load users: ${error.message}`;
  }
}

document.getElementById("fetchUsersButton").addEventListener(
  "click",
  fetchUsers
);


// ===================================
// 10. FETCH API — GET A POST
// ===================================

async function fetchPost() {
  const container = document.getElementById("postContainer");

  container.textContent = "Loading post...";

  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1"
    );

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const post = await response.json();

    container.replaceChildren();

    const title = document.createElement("h3");
    title.textContent = post.title;

    const body = document.createElement("p");
    body.textContent = post.body;

    container.append(title, body);

  } catch (error) {
    container.textContent = `Failed to load post: ${error.message}`;
  }
}

document.getElementById("fetchPostButton").addEventListener(
  "click",
  fetchPost
);


// ===================================
// 11. PROMISE.ALL()
// ===================================

document.getElementById("allButton").addEventListener("click", async () => {
  const result = document.getElementById("allResult");

  result.textContent = "Running promises...";

  try {
    const promises = [
      Promise.resolve("Task 1 completed"),
      Promise.resolve("Task 2 completed"),
      Promise.resolve("Task 3 completed")
    ];

    const results = await Promise.all(promises);

    result.textContent = results.join(" | ");

  } catch (error) {
    result.textContent = error.message;
  }
});


// ===================================
// 12. PROMISE.RACE()
// ===================================

function createTask(message, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(message);
    }, delay);
  });
}

document.getElementById("raceButton").addEventListener("click", async () => {
  const result = document.getElementById("raceResult");

  result.textContent = "Waiting for the fastest task...";

  try {
    const winner = await Promise.race([
      createTask("Task A finished!", 2000),
      createTask("Task B finished!", 1000),
      createTask("Task C finished!", 3000)
    ]);

    result.textContent = winner;

  } catch (error) {
    result.textContent = error.message;
  }
});