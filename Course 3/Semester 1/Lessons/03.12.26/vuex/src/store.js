import { createStore } from "vuex";

const store = {
    state: {
        price: 1500,
        cnt: 1
    },
    getters: {
        price: (state, getters) => state.price,
        cnt: state => state.cnt,
        total: state => state.price * state.cnt
    },
    mutations: {
        increase(state){
            state.cnt++;
        },
        decrease(state){
            if(state.cnt > 1)
                state.cnt--;
        }
    },
    actions: {
        increase(store){
           store.commit('increase');
        },
        decrease(store){
           store.commit('decrease');
        }
    }
}

export default createStore(store)