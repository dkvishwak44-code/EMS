const employees = [
  {
    id: 1,
    firstName: "Aarav",
    email: "employee1@example.com",
    password: "12345678",
    tasksCount: {
      total: 2,
      active: 1,
      completed: 0,
      failed: 0,
      newTasks: 1
    },
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Complete project documentation",
        taskDescription: "Write and submit the final project documentation",
        taskDate: "2023-11-15",
        category: "Documentation"
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Client meeting preparation",
        taskDescription: "Prepare slides for the upcoming client meeting",
        taskDate: "2023-11-20",
        category: "Meeting"
      }
    ]
  },
  {
    id: 2,
    firstName: "Priya",
    email: "employee2@example.com",
    password: "12345678",
    tasksCount: {
      total: 2,
      active: 2,
      completed: 1,
      failed: 1,
      newTasks: 0
    },
    tasks: [
      {
        active: true,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Bug fixes",
        taskDescription: "Fix reported bugs in the payment module",
        taskDate: "2023-11-10",
        category: "Development"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "API integration",
        taskDescription: "Integrate with the third-party shipping API",
        taskDate: "2023-11-18",
        category: "Development"
      }
    ]
  },
  {
    id: 3,
    firstName: "Rahul",
    email: "employee3@example.com",
    password: "12345678",
    tasksCount: {
      total: 2,
      active: 1,
      completed: 0,
      failed: 0,
      newTasks: 1
    },
    tasks: [
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Market research",
        taskDescription: "Research competitors in the target market",
        taskDate: "2023-11-25",
        category: "Research"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Social media campaign",
        taskDescription: "Create content for the holiday campaign",
        taskDate: "2023-12-01",
        category: "Marketing"
      }
    ]
  },
  {
    id: 4,
    firstName: "Ananya",
    email: "employee4@example.com",
    password: "12345678",
    tasksCount: {
      total: 2,
      active: 1,
      completed: 1,
      failed: 0,
      newTasks: 0
    },
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Inventory check",
        taskDescription: "Perform monthly inventory audit",
        taskDate: "2023-11-30",
        category: "Operations"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Team training",
        taskDescription: "Conduct new software training for team",
        taskDate: "2023-11-05",
        category: "HR"
      }
    ]
  },
  {
    id: 5,
    firstName: "Vikram",
    email: "employee5@example.com",
    password: "12345678",
    tasksCount: {
      total: 2,
      active: 2,
      completed: 0,
      failed: 0,
      newTasks: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Budget planning",
        taskDescription: "Prepare Q1 budget for department",
        taskDate: "2023-12-10",
        category: "Finance"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Vendor negotiation",
        taskDescription: "Renew contract with office supplies vendor",
        taskDate: "2023-11-22",
        category: "Procurement"
      }
    ]
  }
];
 const admin =[ {
    "id": 1,
    "email": "admin@example.com",
    "password": "12345678",
  }
]


export const setLocalStorage = ()=>{
   localStorage.setItem("employees",JSON.stringify(employees));
   localStorage.setItem("admin",JSON.stringify(admin));
}
export const getLocalStorage = ()=>{
  const employees = JSON.parse(localStorage.getItem('employees'))
  const admin = JSON.parse(localStorage.getItem('admin'));
   return {employees,admin }; 
}
