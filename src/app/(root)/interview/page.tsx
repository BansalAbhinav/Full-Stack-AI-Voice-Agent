import Agent from '@/components/Agent'
import { getCurrentuser } from '@/lib/actions/auth.action'
import React from 'react'

const page = async () => {
  const user =  await getCurrentuser();
  return (
    <div>
      <h1>Interview Generation</h1>

      <Agent userName= {user?.name} userId={user?.id} type='generate'/>
    </div>
  )
}

export default page
