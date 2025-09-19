// You say what kind of data you expect (rules).
// Zod checks if the incoming data matches those rules.
// If yes ✅ → you get clean data.
// If no ❌ → you get a clear error.

const zod = require("zod")

function validateInput(obj){
    const schema = zod.object({
        email : zod.string().email(),
        password: zod.string().min(8)
    })

    const response = schema.safeParse(obj);
    console.log(response);
}

validateInput({
    email : "bikashdalapati@gmail.com",
    password: '3543415514'
})