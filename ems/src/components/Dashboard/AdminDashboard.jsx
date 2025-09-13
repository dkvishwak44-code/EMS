import React from 'react'
import Header from '../other/Header'
import { set, useForm } from 'react-hook-form'
import CreateTask from '../other/CreateTask'
import AllTask from '../other/AllTask'
import { useState } from 'react'

const AdminDashboard = ({setUser}) => {


  return (
   <>
   <Header setUser={setUser}  />
   <CreateTask />
   <AllTask/>
   </>
  )
}

export default AdminDashboard
