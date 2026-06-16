import { Stack } from "expo-router";
import { useCameraPermissions } from 'expo-camera'
import { useEffect, createContext, useState, useContext } from 'react'

type uriContext = {
  uri: string,
  setUri : (uri: string) => (void)
}

export const UriContext = createContext<uriContext|null>(null)



export const useUri = () => {

  const uriContext = useContext(UriContext)
  if (!uriContext) throw new Error('useUri must be used within UriContext')
  return uriContext

}


export default function RootLayout() {
  const [permission, requestPermission] = useCameraPermissions()


  useEffect(() => {
    if (permission && !permission.granted) {
      requestPermission()
    }
  }, [permission])

  const [uri, setUri] = useState<string>("") 

  return (

  <UriContext value={{uri, setUri}}>
  <Stack screenOptions={{ headerShown: false }} />
  </UriContext>

  )
}
