import React from 'react'

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6">
      <div className="mx-auto max-w-md bg-white rounded-2xl shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Privacy Policy
        </h1>

        <p className="text-sm text-gray-700 mb-3">
          This mobile application uses Facebook Login for authentication
          purposes only.
        </p>

        <p className="text-sm text-gray-700 mb-3">
          When you sign in using Facebook, we may collect basic profile
          information such as your name, email address, and Facebook ID. This
          data is used solely to create and manage your account.
        </p>

        <p className="text-sm text-gray-700 mb-3">
          We do not sell, rent, or share your personal data with third parties.
          All information is stored securely and accessed only when required to
          provide our services.
        </p>

        <p className="text-sm text-gray-700 mb-3">
          You may request deletion of your data at any time by contacting us.
        </p>
      </div>
    </div>
  )
}

export default App