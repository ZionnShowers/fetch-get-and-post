import { newStudent, Student } from "@/lib/types";

const baseURL = "https://zionnfstudentapi-dydcchd6cwdvcae6.westus3-01.azurewebsites.net/api/students";

export const getStudents = async (): Promise<Student[]> => {
    const response = await fetch(baseURL);
    
    if(!response.ok){
        throw new Error("Failed to get students");
    }

    const data: Student[] = await response.json();
    return data;
}

export const addStudent = async (newStudent : newStudent): Promise<Student> => {
    //Whensending a POST we need a second argument.
    //an Object with 3 things.
    const response = await fetch(baseURL + "/add", {
        //1. Method what we want to do
        method: "POST",
        //2. Headers: notes about the request
        headers: {
            "Content-Type": "application/json"
        },
        //3. body: the fata we're sending
        //It has to be text so we Json.stringify
        body: JSON.stringify(newStudent)
    })

    if(!response.ok) {
        throw new Error("Student didn't get added");
    }

    const data: Student = await response.json();
    return data;
}