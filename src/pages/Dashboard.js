import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Package, Truck, TrendingUp, Clock, Plus } from 'lucide-react';

const Dashboard = ({ user }) => {
  const { t } = useTranslation();

  const stats = [
    {
      name: t('dashboard.totalShipments'),
      value: '12',
      icon: <Package className="h-8 w-8 text-blue-600" />,
      change: '+12%',
      changeType: 'positive'
    },
    {
      name: t('dashboard.activeBids'),
      value: '8',
      icon: <Truck className="h-8 w-8 text-green-600" />,
      change: '+8%',
      changeType: 'positive'
    },
    {
      name: 'Success Rate',
      value: '94%',
      icon: <TrendingUp className="h-8 w-8 text-purple-600" />,
      change: '+2%',
      changeType: 'positive'
    },
    {
      name: 'Avg. Delivery',
      value: '2.3 days',
      icon: <Clock className="h-8 w-8 text-orange-600" />,
      change: '-0.5 days',
      changeType: 'positive'
    }
  ];

  const recentActivity = [
    { id: 1, action: 'New shipment posted', time: '2 hours ago', type: 'shipment' },
    { id: 2, action: 'Bid accepted for shipment #123', time: '4 hours ago', type: 'bid' },
    { id: 3, action: 'Delivery completed', time: '6 hours ago', type: 'delivery' },
    { id: 4, action: 'New bid received', time: '8 hours ago', type: 'bid' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900">
          {t('dashboard.welcome')}, {user?.name}!
        </h1>
        <p className="text-gray-600 mt-2">
          {user?.role === 'shipper' ? t('dashboard.shipperDashboard') : t('dashboard.driverDashboard')}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  {stat.icon}
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {stat.name}
                    </dt>
                    <dd className="flex items-baseline">
                      <div className="text-2xl font-semibold text-gray-900">
                        {stat.value}
                      </div>
                      <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                        stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {stat.change}
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {user?.role === 'shipper' ? (
            <>
              <Link
                to="/shipments/new"
                className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-blue-500 rounded-lg border border-gray-300 hover:border-gray-400"
              >
                <div>
                  <span className="rounded-lg inline-flex p-3 bg-blue-50 text-blue-700 ring-4 ring-white">
                    <Plus className="h-6 w-6" />
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="text-lg font-medium">
                    <span className="absolute inset-0" aria-hidden="true" />
                    {t('shipment.createTitle')}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    Post a new shipment for drivers to bid on
                  </p>
                </div>
              </Link>
              
              <Link
                to="/shipments"
                className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-blue-500 rounded-lg border border-gray-300 hover:border-gray-400"
              >
                <div>
                  <span className="rounded-lg inline-flex p-3 bg-green-50 text-green-700 ring-4 ring-white">
                    <Package className="h-6 w-6" />
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="text-lg font-medium">
                    <span className="absolute inset-0" aria-hidden="true" />
                    {t('shipment.myShipments')}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    View and manage your shipments
                  </p>
                </div>
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/shipments"
                className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-blue-500 rounded-lg border border-gray-300 hover:border-gray-400"
              >
                <div>
                  <span className="rounded-lg inline-flex p-3 bg-blue-50 text-blue-700 ring-4 ring-white">
                    <Package className="h-6 w-6" />
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="text-lg font-medium">
                    <span className="absolute inset-0" aria-hidden="true" />
                    {t('shipment.availableShipments')}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    Browse available shipments to bid on
                  </p>
                </div>
              </Link>
              
              <Link
                to="/bids"
                className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-blue-500 rounded-lg border border-gray-300 hover:border-gray-400"
              >
                <div>
                  <span className="rounded-lg inline-flex p-3 bg-green-50 text-green-700 ring-4 ring-white">
                    <Truck className="h-6 w-6" />
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="text-lg font-medium">
                    <span className="absolute inset-0" aria-hidden="true" />
                    {t('bid.myBids')}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    View your bids and their status
                  </p>
                </div>
              </Link>
            </>
          )}
          
          <Link
            to="/profile"
            className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-blue-500 rounded-lg border border-gray-300 hover:border-gray-400"
          >
            <div>
              <span className="rounded-lg inline-flex p-3 bg-purple-50 text-purple-700 ring-4 ring-white">
                <Truck className="h-6 w-6" />
              </span>
            </div>
            <div className="mt-4">
              <h3 className="text-lg font-medium">
                <span className="absolute inset-0" aria-hidden="true" />
                {t('navigation.profile')}
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Update your profile information
              </p>
            </div>
          </Link>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">{t('dashboard.recentActivity')}</h2>
        <div className="flow-root">
          <ul className="-mb-8">
            {recentActivity.map((activity, activityIdx) => (
              <li key={activity.id}>
                <div className="relative pb-8">
                  {activityIdx !== recentActivity.length - 1 ? (
                    <span
                      className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                      aria-hidden="true"
                    />
                  ) : null}
                  <div className="relative flex space-x-3">
                    <div>
                      <span className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white ${
                        activity.type === 'shipment' ? 'bg-blue-500' :
                        activity.type === 'bid' ? 'bg-green-500' :
                        'bg-purple-500'
                      }`}>
                        {activity.type === 'shipment' ? (
                          <Package className="h-5 w-5 text-white" />
                        ) : activity.type === 'bid' ? (
                          <Truck className="h-5 w-5 text-white" />
                        ) : (
                          <Clock className="h-5 w-5 text-white" />
                        )}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                      <div>
                        <p className="text-sm text-gray-500">{activity.action}</p>
                      </div>
                      <div className="text-right text-sm whitespace-nowrap text-gray-500">
                        {activity.time}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
