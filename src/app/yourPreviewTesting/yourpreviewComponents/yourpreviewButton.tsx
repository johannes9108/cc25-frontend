import React from 'react'

interface ButtonProps {
    name: string,
    function: () => void
}

export const Button = (props: ButtonProps) => {
  return (
    <>
    <button className='basic-button' onClick={props.function}>{props.name}</button>
    </>
  )
}
