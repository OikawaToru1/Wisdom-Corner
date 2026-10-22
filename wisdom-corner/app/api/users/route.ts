export async function GET(request : Request){

    const users = [
        { id: 1, name: "John Doe", email: "john.doe@example.com" },
        { id: 2, name: "Jane Smith", email: "jane.smith@example.com" },
        { id: 3, name: "Bob Johnson", email: "bob.johnson@example.com" }
    ];

   return new Response(JSON.stringify(users), {
        status: 200,
        headers: {
            "Content-Type": "application/json"
        }
    });
}


export async function POST(request : Request){

    const body = await request.json();
    const { name, email, password } = body;

    const newUser = {
        id: Math.floor(Math.random() * 1000) + 1,
        name,
        email,
        password
    };
    
    return new Response(JSON.stringify(newUser), {
        status:201,
        headers :{'Content-Type' : 'application/json'}
    });
}