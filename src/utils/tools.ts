export const getRandomIndex = (min:number, max:number) => {
    return Math.trunc(Math.random() *(max-min) + 1);
}

export const getInfo = async (url:string) => {
    const response = await fetch(url);
    if(!response.ok) throw "Bad request"
    const body = await response.json();
    return body;
}