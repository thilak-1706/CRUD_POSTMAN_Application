import axios from 'axios';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';

const API = "http://localhost:4000";

function App() {

  const [people, setPeople] = useState([]);
  const [form, setForm] = useState({ name: "", age: "", roll: "", mail:"", dept: "", phone: "", mentor:"" });

  // form edit
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", age: "", roll: "", mail:"", dept: "",  phone:"", mentor: "" });

  // Read user
  async function load() {
    const res = await axios.get(`${API}/`);
    setPeople(res.data);
  }
  useEffect(() => { load(); }, []);

  // Create User
  async function addPerson(e) {
    e.preventDefault();
    if (!form.name || !form.age || !form.roll || !form.mail || !form.dept || !form.phone || !form.mentor) return alert("Please Fill all required details..");

    const res = await axios.post(`${API}/`, {
      name: form.name,
      age: Number(form.age),
      roll: form.roll,
      mail: form.mail,
      dept: form.dept,
      phone: form.phone,
      mentor: form.mentor
    });

    setPeople([...people, res.data]);
    setForm({ name: "", age: "", roll: "", mail:"", dept: "", phone:"", mentor: "" }); // clear form
  }

  //Edit use 
  function startEdit(p){
    setEditId(p._id);
    setEditForm({name:p.name, age:Number(p.age), roll:p.roll, mail:p.mail, dept:p.dept, phone:p.phone, mentor:p.mentor});
  }

  //Cancel edit
  function cancelEdit(){
    setEditId(null);
  }

  // Save edit update
  async function saveEdit(id) {
    if (!editForm.name || !editForm.age || !editForm.roll || !editForm.mail || !editForm.dept || !editForm.phone || !editForm.mentor) return alert("Please Fill all required details..");

    const res = await axios.put(`${API}/${id}`, {
  name: editForm.name,
  age: Number(editForm.age),
  roll: editForm.roll,
  mail: editForm.mail,
  dept: editForm.dept,
  phone: editForm.phone,
  mentor: editForm.mentor
});

    setPeople(people.map(p => (p._id === id ? res.data : p)));
    setEditId(null);
    setEditForm({ name: "", age: "", roll: "", mail:"", dept: "", phone:"", mentor:"" });

  }

  //delete

  async function remove(id) {
    await axios.delete(`${API}/${id}`); //request sent
    setPeople(people.filter(p => p._id !== id));
  }

  return (
    <div className="container mt-5">
      {/* row for add users */}
      <div className='row justify-content-center'>
        <div className='col-md-6'>
          <center><h2>BIT STUDENTS - ADD STUDENT</h2></center>
          <strong><hr /></strong>
          <form onSubmit={addPerson}>
            <input type='text' placeholder='Enter your name' required className='form-control mb-3'
              value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input type='number' placeholder='Enter your age' required className='form-control mb-3'
              value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
            <input type='text' placeholder='Enter your Roll_Number' required className='form-control mb-3'
              value={form.roll} onChange={(e) => setForm({ ...form, roll: e.target.value })} />
              <input type='email' placeholder='Enter your Mail ID' required className='form-control mb-3'
              value={form.mail} onChange={(e) => setForm({ ...form, mail: e.target.value })} />
            <input type='text' placeholder='Enter your Department' required className='form-control mb-3'
              value={form.dept} onChange={(e) => setForm({ ...form, dept: e.target.value })} />
            <input type='text' placeholder='Enter your Phone Number' required className='form-control mb-3'
              value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <input type='text' placeholder='Enter your Mentor' required className='form-control mb-3'
              value={form.mentor} onChange={(e) => setForm({ ...form, mentor: e.target.value })} />
            <button className='btn btn-primary w-100'>Add Student</button>
          </form>
        </div>
      </div>

      <hr />
      {/* row for list user */}
      <div className='row mt-5'>
        <div className='col'>
          <h2 className='mb-3'>STUDENTS LIST</h2>
          {people.length === 0 ? (
            <p>No Students Found</p>
          ) : (
            <table className="table table-bordered table-striped">
              <thead className="table-dark">
                <tr>
                  <th>NAME</th>
                  <th>AGE</th>
                  <th>ROLL NUMBER</th>
                  <th>EMAIL ID</th>
                  <th>DEPT</th>
                  <th>PHONE NUMBER</th>
                  <th>MENTOR</th>
                  <th style={{ width: "200px" }}>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {people.map(p => (
                  <tr key={p._id}>
                    {editId === p._id ? (
                      <>
                        <td>
                          <input type='text' className='form-control'
                            value={editForm.name}
                            onChange={e => setEditForm({ ...editForm, name: e.target.value })} />
                        </td>
                        <td>
                          <input type='number' className='form-control'
                            value={editForm.age}
                            onChange={e => setEditForm({ ...editForm, age: e.target.value })} />
                        </td>
                        <td>
                          <input type='text' className='form-control'
                            value={editForm.roll}
                            onChange={e => setEditForm({ ...editForm, roll: e.target.value })} />
                        </td>
                        <td>
                          <input type='email' className='form-control'
                            value={editForm.mail}
                            onChange={e => setEditForm({ ...editForm, mail: e.target.value })} />
                        </td>
                        <td>
                          <input type='text' className='form-control'
                            value={editForm.dept}
                            onChange={e => setEditForm({ ...editForm, dept: e.target.value })} />
                        </td>
                        <td>
                          <input type='text' className='form-control'
                            value={editForm.phone}
                            onChange={e => setEditForm({ ...editForm, phone: e.target.value })} />
                        </td>
                        <td>
                          <input type='text' className='form-control'
                            value={editForm.mentor}
                            onChange={e => setEditForm({ ...editForm, mentor: e.target.value })} />
                        </td>
                        <td>
                          <button className='btn btn-success me-2' onClick={() => saveEdit(p._id)}>Save</button>
                          <button className='btn btn-warning' onClick={cancelEdit}>Cancel</button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td>{p.name}</td>
                        <td>{p.age}</td>
                        <td>{p.roll}</td>
                        <td>{p.mail}</td>
                        <td>{p.dept}</td>
                        <td>{p.phone}</td>
                        <td>{p.mentor}</td>
                        <td>
                          <button className='btn btn-primary me-2' onClick={() => startEdit(p)}>Edit</button>
                          <button className='btn btn-danger' onClick={() => remove(p._id)}>Delete</button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
