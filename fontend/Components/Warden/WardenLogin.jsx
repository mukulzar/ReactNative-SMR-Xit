import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';

const WardenLogin = () => {
      const [phoneNo, setPhoneNo] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);


  const HandelLogin = () =>{

    console.log(password);
    console.log(phoneNo);
    
  }

  return (
    
 <ScrollView
      className="flex-1 bg-neutral-900 p-2"
      contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center' }}
    >

      <View className="absolute w-full h-full bg-neutral-700 rotate-45" />

  
      <View className="max-w-md w-full bg-black p-5 rounded-xl z-10 shadow-md shadow-black space-y-8">

       <View>
                 <Text className="mt-6 text-center text-3xl font-extrabold text-neutral-600">
                    login as a {' '}
                    <Text className='text-white'>
                       Warden
                    </Text>
               
                 </Text>
               </View>

        <View className="mt-8 space-y-6">

          <View className="mb-4  ">
            <TextInput
              placeholder="Phone Number"
              keyboardType="phone-pad"
              value={phoneNo}
              onChangeText={setPhoneNo}
              className="bg-neutral-900 border border-black rounded-md px-3 py-2 text-white placeholder:text-neutral-400 shadow-md"
            />
          </View>

 
          <View className="mb-4  ">
            <TextInput
              placeholder="Password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              className="bg-neutral-900 border border-black rounded-md px-3 py-2 text-white placeholder:text-neutral-400 shadow-md"
            />
          </View>


          {error && (
            <Text className="text-red-500 text-sm text-center">{error}</Text>
          )}


                    <TouchableOpacity
            onPress={HandelLogin}
            disabled={loading}
            className={`w-full py-2 px-4 rounded-md text-white bg-yellow-500 justify-center items-center ${
              loading ? 'opacity-50' : ''
            }`}
          >
            <Text className="text-white text-sm font-medium">
              {loading ? 'Signing in...' : 'Sign in'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>


      <View className="absolute bottom-2 flex-row">
        <Text className="text-neutral-400 text-lg">Create an account? </Text>
        <Text
          className="text-yellow-500 text-lg"
          onPress={() => navigate('/user/register')}
        >
          Register
        </Text>
      </View>
    </ScrollView>
  )
}

export default WardenLogin;



