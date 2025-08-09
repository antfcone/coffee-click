'use client';

import { useAuth } from '@/hooks/useAuth';

export default function UserProfile() {
  const { user, loading, error, logout, refreshToken, isAuthenticated } = useAuth();

  if (loading) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-center mb-4">Não autenticado</h2>
        <p className="text-gray-600 text-center">Você precisa fazer login para ver seu perfil.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          Erro: {error}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-center mb-6">Perfil do Usuário</h2>
      
      <div className="space-y-4">
        {user?.photoURL && (
          <div className="flex justify-center">
            <img 
              src={user.photoURL} 
              alt="Foto do perfil" 
              className="w-20 h-20 rounded-full"
            />
          </div>
        )}
        
        <div>
          <label className="block text-sm font-medium text-gray-700">Nome:</label>
          <p className="text-gray-900">{user?.displayName || 'Não informado'}</p>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700">Email:</label>
          <p className="text-gray-900">{user?.email}</p>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700">ID do Usuário:</label>
          <p className="text-gray-900 text-sm break-all">{user?.uid}</p>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700">Email Verificado:</label>
          <p className="text-gray-900">{user?.emailVerified ? 'Sim' : 'Não'}</p>
        </div>
        
        {user?.tokenExpiration && (
          <div>
            <label className="block text-sm font-medium text-gray-700">Token Expira em:</label>
            <p className="text-gray-900">{user.tokenExpiration.toLocaleString()}</p>
          </div>
        )}
        
        <div className="flex space-x-2 pt-4">
          <button
            onClick={refreshToken}
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
          >
            Renovar Token
          </button>
          
          <button
            onClick={logout}
            className="flex-1 bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700"
          >
            Sair
          </button>
        </div>
        
        {user?.token && (
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Token (primeiros 50 caracteres):</label>
            <p className="text-xs bg-gray-100 p-2 rounded break-all">
              {user.token.substring(0, 50)}...
            </p>
          </div>
        )}
      </div>
    </div>
  );
} 