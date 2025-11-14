import { getQuery, readBody } from 'h3';
export default defineEventHandler(async (event) => {

    // const { name } = getQuery(event);
    // const { age } = await readBody(event);
    // return {
    //     message: `Hello, ${name}! Your are ${age} years old.`,
    // }

    const { data } = await $fetch('https://api.currencyapi.com/v3/latest?apikey=cur_live_GdJn0zbjMHsLnRipswliYnT3T5WFzmyac77smjlY');
    return data;
})