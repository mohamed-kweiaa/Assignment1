/**
 * @param {integer} init
 * @return { increment: Function, decrement: Function, reset: Function }
 */
var createCounter = function (init) {
    x = init;

    const increment = function () {
        ++init
        return init;

    };

    function decrement() {
        --init
        return init;

    };

    const reset = () => {
        init = x;
        return x;

    };

    return {increment, decrement, reset};

};


/**
 * const counter = createCounter(5)
 * counter.increment(); // 6
 * counter.reset(); // 5
 * counter.decrement(); // 4
 */