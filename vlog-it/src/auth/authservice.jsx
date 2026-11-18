export async function login(email, password) {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (email === "yeah@yeah" && password === "yeah") {
        return { id: 1, email };  
    } 
}