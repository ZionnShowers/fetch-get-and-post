//The Student Interface is One ro One for our student model
//Even though C# write GraduationYear ASPNET send camel so graduationYear works
export interface Student {
    id: number;
    name: string;
    major: string;
    graduationYear: number;
}

//There is no ID because our DB will create one for us
export interface newStudent {
    name: string;
    major: string;
    graduationYear: number;
}