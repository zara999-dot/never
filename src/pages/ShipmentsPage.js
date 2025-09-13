import React from 'react';
import { useTranslation } from 'react-i18next';
import { Package, MapPin, Clock, DollarSign, Eye } from 'lucide-react';

const ShipmentsPage = ({ user }) => {
  const { t } = useTranslation();

  // Mock data - in real app, this would come from API
  const shipments = [
    {
      id: '1',
      originCity: 'New York',
      destinationCity: 'Los Angeles',
      description: 'Electronics shipment',
      weight: 2.5,
      deadline: '2024-02-15',
      priceRange: '$500 - $800',
      status: 'posted',
      bidCount: 3
    },
    {
      id: '2',
      originCity: 'Chicago',
      destinationCity: 'Miami',
      description: 'Furniture delivery',
      weight: 1.8,
      deadline: '2024-02-18',
      priceRange: '$300 - $500',
      status: 'bidding_closed',
      bidCount: 5
    },
    {
      id: '3',
      originCity: 'Seattle',
      destinationCity: 'Denver',
      description: 'Medical supplies',
      weight: 0.5,
      deadline: '2024-02-12',
      priceRange: '$200 - $350',
      status: 'in_transit',
      bidCount: 2
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'posted': return 'bg-blue-100 text-blue-800';
      case 'bidding_closed': return 'bg-yellow-100 text-yellow-800';
      case 'in_transit': return 'bg-green-100 text-green-800';
      case 'delivered': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{t('shipment.title')}</h1>
          <p className="text-gray-600 mt-1">
            {user?.role === 'shipper' ? t('shipment.myShipments') : t('shipment.availableShipments')}
          </p>
        </div>
        {user?.role === 'shipper' && (
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
            {t('shipment.createButton')}
          </button>
        )}
      </div>

      {/* Shipments List */}
      <div className="grid gap-6">
        {shipments.length === 0 ? (
          <div className="text-center py-12">
            <Package className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">{t('shipment.noShipments')}</h3>
            <p className="mt-1 text-sm text-gray-500">
              {user?.role === 'shipper' 
                ? 'Get started by creating your first shipment.'
                : 'No shipments are currently available for bidding.'
              }
            </p>
          </div>
        ) : (
          shipments.map((shipment) => (
            <div key={shipment.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {shipment.originCity} → {shipment.destinationCity}
                    </h3>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(shipment.status)}`}>
                      {t(`shipment.${shipment.status}`)}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{shipment.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                    <div className="flex items-center">
                      <Package className="h-5 w-5 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-600">
                        {shipment.weight} {t('shipment.weight')}
                      </span>
                    </div>
                    
                    <div className="flex items-center">
                      <Clock className="h-5 w-5 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-600">
                        {new Date(shipment.deadline).toLocaleDateString()}
                      </span>
                    </div>
                    
                    <div className="flex items-center">
                      <DollarSign className="h-5 w-5 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-600">
                        {shipment.priceRange}
                      </span>
                    </div>
                    
                    <div className="flex items-center">
                      <Eye className="h-5 w-5 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-600">
                        {shipment.bidCount} {shipment.bidCount === 1 ? 'bid' : 'bids'}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="ml-4 flex space-x-2">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    {t('shipment.viewBids')}
                  </button>
                  {user?.role === 'driver' && shipment.status === 'posted' && (
                    <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">
                      {t('bid.placeBidButton')}
                    </button>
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

export default ShipmentsPage;
