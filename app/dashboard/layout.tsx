import React from 'react'

const Layout = ({ children }: { children: React.ReactNode}) => {
  return (
    <div>
      <p>Dash Grupe Nav</p>
      {children}
    </div>
  )
}

export default Layout
