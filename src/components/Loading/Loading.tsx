import { Box } from '@chakra-ui/react'
import React, { memo } from 'react'

const Loading = () => {
  return (
    <Box style={{color:"red"}}>
      Loading....
    </Box>

  )
}

export default memo(Loading)