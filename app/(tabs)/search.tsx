import MovieCard from '@/components/MovieCard'
import { images } from '@/constants/images'
import React, { useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, Image, Text, View } from 'react-native'

import { icons } from '@/constants/icons'
import { fetchMovies } from '@/services/api'
import { updateSearchCount } from '@/services/appwrite'
import useFetch from '@/services/useFetch'
import { SearchBar } from 'react-native-screens'
const search = () => {
   
 const [searchQuery, setSearchQuery] = useState('')

  const {data : movies,
    loading, 
    error,
    refetch : loadMovies,
    reset
  } = useFetch( () => fetchMovies({
    query: searchQuery
    
  }), false)

  const handleSearch = (text: string) => {
   setSearchQuery(text)
  }


  //debounced
useEffect(  () => {
   updateSearchCount(searchQuery, movies[0]);
  const timeoutId = setTimeout(async () => {
 if(searchQuery.trim())
  {
    await loadMovies();
  }
  else {
    reset()
  }
  }, 500)
  return () => clearImmediate(timeoutId)
}, [searchQuery])
  return (
    <View className='flex-1 bg-primary'>
      <Image source={images.bg}   />


      <FlatList data={movies} renderItem={({item}) => <MovieCard {...item} />}
       keyExtractor={(item)=> item.id.toString()}
       className='px-5'
       numColumns={3}
       columnWrapperStyle ={{
        justifyContent: 'center',
        gap:16,
        marginVertical: 16
       }}
       contentContainerStyle={{ paddingBottom: 100}}
       ListHeaderComponent={
        <>
          <View className='w-full flex-row justify-center mt-20 items-center'>
            <Image source={icons.logo} className='w-12 h-10'  />

          </View>

          <View className='my-5'>
            <SearchBar placeholder='Search movies...'  value={searchQuery}  
            onChangeText={handleSearch}
            />

          </View>

          {loading && (
            <ActivityIndicator size="large" color="#0000ff" className='my-3' />
          )}

          {error && (
            <Text className ="text-red-500 px-5 my-3"> Error: {error.message}</Text>
          )}


          {
            !loading && !error && searchQuery.trim() && movies?.length > 0 && (

            <Text className='text-xl text-while font-bold'>
              Search Result for{''}
              <Text className='text-accent'> {searchQuery}</Text>
            </Text>
          ) }
        </>
       }

       ListEmptyComponent={
        !loading && !error ? (
          <View className='mt-10 px-5' >
            <Text  className='text-center text-gray-500'>
              {searchQuery.trim() ? 'No movie found' : 'Search for a movie'}
            </Text>
          </View>
        ) : null
       }
      /> 
    </View>
  )
}

export default search