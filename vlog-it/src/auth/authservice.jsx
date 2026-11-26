export async function login(email, password) {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (email === "yeah@yeah" && password === "yeah") {
        return { id: 1, email };  
    } 
}

export async function email_check(email){
    if(email === "yeah@yeah"){
        return {id: 1, email};
    }
    return null;
}