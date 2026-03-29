import { useState  }  from 'react';
import "./UserForm.css"


export default function UserForm({addUser}) {
    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        age: "",
        email: "",
    })

    const [errors, setErrors] = useState({});

    const handleChange = (event) => {
        const {name, value} = event.target;

        setForm((prev) =>({ ...prev, [name]: value, }))
    }

    const validateForm = () => {
        const newErrors = {}

        if (!form.firstName.trim()) {
            newErrors.firstName = "First name is required"
        }

        if (!form.lastName.trim()) {
            newErrors.lastName = "Last name is required"
        }

            if (!form.email.includes("@")) {
            newErrors.email = "Email must contain @";
        }

        if (Number(form.age) <= 0) {
            newErrors.age = "Age must be greater than 0";
        }

        return newErrors;
        
    }

    const handleSubmit = (event) => {
        event.preventDefault();

        const validationErrors = validateForm();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors({});

        const newUser = {
            id: Date.now(),
            firstName: form.firstName,
            lastName: form.lastName,
            age: Number(form.age),
            email: form.email,
        }

        addUser(newUser);

        setForm({
            firstName: "",
            lastName: "",
            age: "",
            email: "",
        })
    }

    return (
        <div className='user-form-container'>
            <form onSubmit={handleSubmit} className='user-form'>
            <div className='user-form__field'>
                <input
                type="text"
                name="firstName"
                placeholder="First name"
                value={form.firstName}
                onChange={handleChange}
                className={errors.firstName ? "input-error" : ""}
                />
                {errors.firstName && <p className='error'>{errors.firstName}</p>}
            </div>

            <div className='user-form__field'>
                <input
                type="text"
                name="lastName"
                placeholder="Last name"
                value={form.lastName}
                onChange={handleChange}
                className={errors.lastName ? "input-error" : ""}
                />
                {errors.lastName && <p className='error'>{errors.lastName}</p>}
            </div>

            <div className='user-form__field'>
                <input
                type="number"
                name="age"
                placeholder="Age"
                value={form.age}
                onChange={handleChange}
                className={errors.age ? "input-error" : ""}
                />
                {errors.age && <p className='error'>{errors.age}</p>}
            </div>

            <div className='user-form__field'>
                <input
                type="text"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className={errors.email ? "input-error" : ""}
                />
                {errors.email && <p className='error'>{errors.email}</p>}
            </div>

            <button type="submit" className='user-form__button'>Добавить пользователя</button>
        </form>
        </div>
    )
}
