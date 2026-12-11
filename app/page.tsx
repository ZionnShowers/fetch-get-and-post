"use client";
import { addStudent, getStudents } from "@/dataservices/dataservices";
import { newStudent, Student } from "@/lib/types";
import { useEffect, useState, SubmitEvent } from "react";

export default function Home() {
  // We have a variable and a setter function to alter that variable
  //<Students[]> tells TS what will go in eventually aka our list of students
  const [students, setStudents] = useState<Student[]>([]);
  const [name, setName] = useState<string>("");
  const [major, setMajor] = useState<string>("");
  const [graduationYear, setGraduationYear] = useState<string>("");

  //Message for the user either loading, error, or nothing
  const [message, setMessage] = useState<string>("Loading Students");

  const loadStudents = async (): Promise<void> => {
    try {
      //We're asking our Services for our Student List
      //Then we will save it to our state
      const data = await getStudents();
      setStudents(data);
      setMessage("");
    } catch (error) {
      console.error(error);
      setMessage("Couldn't load the the students check the console.")
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>):Promise<void> => {
    event.preventDefault();

    const student:newStudent = {
      name: name,
      major: major,
      graduationYear: Number(graduationYear)
    }

    try {
      //ask the data services to POST IT. We get back saved student, with its Id
      const savedStudent = await addStudent(student);
      console.log(savedStudent);
      
      //Get the list Again, so the new student shows up
      loadStudents()
    } catch (error) {
      console.error("Couldn't save the student. Check the console")
      setMessage("Couldn't save the student. He's with Jacoozi <3");
    }

  }


  return (

    // {/* One <li> for each student. The Id from the Database makes a good key */}
    <main className="mx-auto w-full max-w-2xl p-8">

    <h1 className="text-2xl font-bold">Students</h1>


      {/* We're going to need Form that will run our helper function handle submits */}

    <form onSubmit={handleSubmit} className="mb-4 flex-wrap gap-2">
      <input type="text"
      placeholder="Name"
      value={name}
      onChange={(event) => setName(event.target.value)}
      required
      className="rounded border border-gray-300 px-3 py-2"
      />

      <input type="text"
      placeholder="Major"
      value={major}
      onChange={(event) => setMajor(event.target.value)}
      required
      className="rounded border border-gray-300 px-3 py-2"
      />

      <input type="number"
      placeholder="Year Graduated"
      value={graduationYear}
      onChange={(event) => setGraduationYear(event.target.value)}
      required
      className="rounded border border-gray-300 px-3 py-2"
      />

      <button type="submit" className="rounded bg-blue-600 px-3 py-2 text white">
      Save student
      </button>
    </form>


      {/* Show ONLY when there is a message */}
      {message !== "" && <p>(messge)</p>}

      <p>Students in Database: {students.length}</p>

      <ul>
        {students.map((student) => (

          <li key={student.id} className="flex justify-between border-t border-gray-200 p-y">
            <strong>{student.name}</strong>
            <span>{student.major}, class of {student.graduationYear}</span>
          </li>
        ))}
      </ul>
    </main>
  )
}
