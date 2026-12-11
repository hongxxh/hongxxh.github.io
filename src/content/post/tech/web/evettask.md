---
title: "JS Event Loop"
description: "厘清 task 与微任务的执行顺序，结合示例说明点击、rAF、定时器与 Promise 的先后，以及模拟点击的差异。"
publishDate: 2025-02-19
tags: ["JavaScript"]
---

## 什么是 Event Loop？

Event Loop（事件循环）是 JavaScript 宿主环境（如浏览器、Node.js）用来协调事件、用户交互、脚本执行、渲染及网络 I/O 等任务的并发调度模型。 

由于 JS 引擎主线程是单线程的，Event Loop 负责在主线程空闲时不断从各类任务队列中取出任务压入调用栈执行，从而实现“单线程非阻塞异步”。

> To coordinate events, user interaction, scripts, rendering, networking, and so forth, user agents must use event loops as described in this section. Each agent has an associated event loop, which is unique to that agent. 

[WHATWG HTML Standard - Event loops](https://html.spec.whatwg.org/multipage/webappapis.html#event-loops)

<!-- more -->

## Task 与 Microtask

严格来说，JavaScript（ECMAScript）官方标准以及 WHATWG HTML 规范中，都没有 Macrotask（宏任务）这个正式术语。 它是一个社区和浏览器引擎（如 V8）开发者为了与 Microtask（微任务）做区分而广泛使用的非官方俗称。

*from [ECMA-262: Jobs and Job Queues](https://tc39.es/ecma262/#sec-jobs)*

是的，macroTask（宏任务）是一种约定俗成。规范中仅定义了 Task

> A task is anything scheduled to be run by the standard mechanisms such as initially starting to execute a script, asynchronously dispatching an event, and so forth. Other than by using events, you can enqueue a task by using setTimeout() or setInterval().


具体来说，事件循环是由宿主环境（浏览器、Node.js 等）实现的。在浏览器标准中，常说的 Macrotask 在规范里直接就叫 Task（任务），对应的队列叫 Task Queue（任务队列）。规范甚至明确指出：**The microtask queue is not a task queue** 。 

*from WHATWG HTML 规范（浏览器宿主环境标准） [WHATWG HTML Standard: Event loops](https://html.spec.whatwg.org/multipage/webappapis.html#event-loops)*

换句话说，所有非 microTask 的事件都是 task，即俗称的 macroTask（宏任务）。但严格的官方定义里只有 **task**。



## Event Loop 执行机制

常见的 task：setTimeout、setInterval、DOM 事件、I/O、script 整体代码、MessageChannel；
常见的 mircoTask：Promise.then/catch/finally、queueMicrotask、MutationObserver

JavaScript 是单线程语言，会使用一个调用栈（Call Stack）来管理执行中的函数。
当一个函数被调用时，它会被压入栈中，执行完成后，函数会被从栈中弹出。如果栈为空，事件循环会检查是否有待处理的事件。

事件（如I/O 操作、定时器、UI rendering、异步等）会被放入一个消息队列。这些事件会按照**某种顺序**排队等待执行。

HTML 规范中定义：
> An event loop has one or more task queues. A task queue is a set of tasks.

事件循环的顺序：
1. 选择并执行一个 Task。注意，并不是严格的先进先出（FIFO）队列，规范里它们本质上是 Set（集合），是浏览器根据其自身的调度算法来决定执行顺序的。
2. 清空 **Microtask** 队列。如果在执行微任务期间又入队了新的微任务，循环会一直执行，直到整个微任务队列彻底清空。
3. 更新渲染（如果有的话）
4. 执行空闲回调（Idle Period）：如果本帧渲染完成且距离下一帧还有剩余空闲时间，执行 requestIdleCallback 注册的低优先级回调。


requestAnimationFrame 既不是标准意义上的 Task（宏任务），也不是 Microtask（微任务），而是挂在事件循环 “更新渲染（Update the rendering）” 阶段的动画帧回调。其要求浏览器在下一次重绘之前，调用用户提供的回调函数。


### 那 task 队列里的事件的优先级是怎么样的呢？

Chromium 源码里，也分为“任务”与“微任务”分属两层架构管理。 [源码](https://source.chromium.org/chromium/chromium/src/+/main:third_party/blink/renderer/bindings/core/v8/v8_script_runner.cc)
1. 普通任务（对应社区常说的 Macrotask），位置： base/pending_task.h（base::PendingTask）
2. 微任务（Microtask），V8 引擎层定义：v8/include/v8-microtask.h

在 chrome 执行环境下，这几个事件的调用顺序无论如何调整，都是

click -> microtask -> requestAnimationFrame -> timers（setTimeout, setInterval） （通常交互任务优先级最高，其他任务按入队时间或引擎调度策略选取）

换句话说，浏览器内部对执行时机进行了优化，保证用户响应能得到最快执行


```js
// 按钮点击
document.getElementById("btn").addEventListener("click", () => {
    console.log(Date.now() , ":", 'click')
});

// 与 timers 按顺序执行
channel.port2.postMessage("Hello from port2!");

// timers
setTimeout(() => {
    console.log(Date.now() , ":", "timers");
}, 0);

// microtask
Promise.resolve().then(() => {
    console.log(Date.now() , ":", "promise1");
}).then(function () {
    console.log(Date.now() , ":", "promise2");
});;

// requestAnimationFrame
requestAnimationFrame(() => {
    console.log(Date.now() , ":", "requestAnimationFrame");
});
```

直观查看 JS 执行 [JavaScript Visualizer](https://www.jsv9000.app/)


## click 的差别

要注意，在 chrome 中，用户点击的行为和浏览器模拟点击的行为，在事件循环中的处理是不一样的。

标准术语表达为：浏览器事件系统在“宿主外部异步派发（Trusted Event）”与“JS 内部同步派发（Synthetic Event）”之间的核心架构差异。

用户点击的 click 行为： click 任务会和其他任务（如定时器）一起排队等待执行。只有在主线程空闲，并且所有微任务都执行完毕后，事件循环才会将这个 click 任务推入执行栈。

Chromium 调度路径：硬件 -> Browser -> IPC -> SequenceManager 入队为 PendingTask

执行：listener1 -> 清空 Microtasks -> listener2

而 JavaScript 模拟点击在事件循环中，element.click() 方法本身是一个同步操作。当调用它时，它会立即触发一个 click 事件。这个事件并不会作为独立的任务被推入队列，而是**同步地**在当前代码块中执行。

Chromium 调度路径：当前栈帧内 V8 -> Blink::HTMLElement::click() 同步递归调用

执行：listener1 -> listener2 -> 外部同步代码结束 -> 清空 Microtasks


```
console.log('A. start');

document.getElementById('btn').addEventListener('click', function() {
  console.log('B. click event handler started');
  
  Promise.resolve().then(() => {
    console.log('C. Promise resolved');
  });
  
  console.log('D. click event handler finished');
});

// 同步调用 .click()
document.getElementById('btn').click();

console.log('E. end');
```
这里的输出顺序是  A -> B -> D -> E -> C。
document.getElementById('btn').click() 是一个同步调用，click 事件处理函数会立即被执行，其执行过程会阻塞主线程，直到它完成。

可参考 [Tasks, microtasks, queues and schedules](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/)
