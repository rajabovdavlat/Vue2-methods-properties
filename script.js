new Vue({
    el: 'app',
    data: {
        name: 'Dimon',
        age: 25,
        title: 'User'
    },
    methods: {
        seyHello() {
            return 'Hello' + this.name;
        }
    }
});