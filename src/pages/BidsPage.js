import React from 'react';
import { useTranslation } from 'react-i18next';
import { Truck, DollarSign, Clock, CheckCircle, XCircle } from 'lucide-react';

const BidsPage = ({ user }) => {
  const { t } = useTranslation();

  // Mock data - in real app, this would come from API
  const bids = [
    {
      id: '1',
      shipmentId: '1',
      shipmentRoute: 'New York → Los Angeles',
      amount: 650,
      message: 'I can deliver this within 2 days',
      status: 'pending',
      createdAt: '2024-02-10T10:30:00Z',
      driverName: 'John Smith'
    },
    {
      id: '2',
      shipmentId: '2',
      shipmentRoute: 'Chicago → Miami',
      amount: 450,
      message: 'Experienced driver with clean record',
      status: 'accepted',
      createdAt: '2024-02-09T14:20:00Z',
      driverName: 'Mike Johnson'
    },
    {
      id: '3',
      shipmentId: '3',
      shipmentRoute: 'Seattle → Denver',
      amount: 280,
      message: 'Available immediately',
      status: 'rejected',
      createdAt: '2024-02-08T09:15:00Z',
      driverName: 'Sarah Davis'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'accepted': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'accepted': return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'rejected': return <XCircle className="h-5 w-5 text-red-600" />;
      default: return <Clock className="h-5 w-5 text-yellow-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{t('bid.title')}</h1>
        <p className="text-gray-600 mt-1">{t('bid.myBids')}</p>
      </div>

      {/* Bids List */}
      <div className="grid gap-6">
        {bids.length === 0 ? (
          <div className="text-center py-12">
            <Truck className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">{t('bid.noBids')}</h3>
            <p className="mt-1 text-sm text-gray-500">
              {user?.role === 'driver' 
                ? 'Start by browsing available shipments and placing bids.'
                : 'No bids have been placed on your shipments yet.'
              }
            </p>
          </div>
        ) : (
          bids.map((bid) => (
            <div key={bid.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {bid.shipmentRoute}
                    </h3>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(bid.status)}`}>
                      {t(`bid.${bid.status}`)}
                    </span>
                  </div>
                  
                  {user?.role === 'shipper' && (
                    <p className="text-gray-600 mb-2">Driver: {bid.driverName}</p>
                  )}
                  
                  <div className="flex items-center space-x-6 mb-4">
                    <div className="flex items-center">
                      <DollarSign className="h-5 w-5 text-gray-400 mr-2" />
                      <span className="text-lg font-semibold text-gray-900">
                        ${bid.amount}
                      </span>
                    </div>
                    
                    <div className="flex items-center">
                      <Clock className="h-5 w-5 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-600">
                        {new Date(bid.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  
                  {bid.message && (
                    <p className="text-gray-600 mb-4">"{bid.message}"</p>
                  )}
                </div>
                
                <div className="ml-4 flex items-center space-x-2">
                  {getStatusIcon(bid.status)}
                  
                  {user?.role === 'shipper' && bid.status === 'pending' && (
                    <div className="flex space-x-2">
                      <button className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700">
                        {t('bid.acceptBid')}
                      </button>
                      <button className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700">
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default BidsPage;
