import React from 'react'
import { db } from '../../lib/firebase'

const useFirebaseUser = () => {
    

  return {

  }
}

export default useFirebaseUser

// async function getCities(db) {
//   const citiesCol = collection(db, 'cities');
//   const citySnapshot = await getDocs(citiesCol);
//   const cityList = citySnapshot.docs.map(doc => doc.data());
//   return cityList;
// }