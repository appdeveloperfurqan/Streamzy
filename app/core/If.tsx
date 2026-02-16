import React, { ReactNode, memo } from "react"

interface IfProps {
  condition: boolean
  children: ReactNode
  elseComp?: ReactNode
}

const If: React.FC<IfProps> = ({ condition, children, elseComp }) => {
  if (condition) {
    return <>{children}</>
  } else {
    return <>{elseComp ?? null}</>
  }
}

export default memo(If)

