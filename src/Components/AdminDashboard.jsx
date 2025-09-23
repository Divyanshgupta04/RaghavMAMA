import React, { useContext } from 'react';
import { ProductsData } from '../context/Context';
import { Link } from 'react-router-dom';
import { ADMIN_ROUTES } from '../config/admin';
import { 
  Users, 
  Package, 
  ShoppingCart, 
  DollarSign, 
  TrendingUp, 
  AlertCircle,
  Plus,
  Eye
} from 'lucide-react';

const AdminDashboard = () => {
  const { isDarkMode, product, addCart } = useContext(ProductsData);

  // Mock data for dashboard stats
  const stats = [
    {
      title: 'Total Users',
      value: '1,234',
      change: '+12%',
      icon: Users,
      color: 'blue'
    },
    {
      title: 'Total Products',
      value: product.length.toString(),
      change: '+5%',
      icon: Package,
      color: 'green'
    },
    {
      title: 'Total Orders',
      value: '456',
      change: '+18%',
      icon: ShoppingCart,
      color: 'purple'
    },
    {
      title: 'Revenue',
      value: '$12,345',
      change: '+25%',
      icon: DollarSign,
      color: 'yellow'
    }
  ];

  const recentActivities = [
    { action: 'New user registered', time: '2 minutes ago', type: 'user' },
    { action: 'Product "Pan Card" updated', time: '15 minutes ago', type: 'product' },
    { action: 'New order received', time: '1 hour ago', type: 'order' },
    { action: 'User profile updated', time: '2 hours ago', type: 'user' },
  ];

  const quickActions = [
    { 
      title: 'Add New Product', 
      desc: 'Create a new product listing', 
      link: ADMIN_ROUTES.PRODUCTS, 
      icon: Plus,
      color: 'green'
    },
    { 
      title: 'View Users', 
      desc: 'Manage user accounts', 
      link: ADMIN_ROUTES.USERS, 
      icon: Users,
      color: 'blue'
    },
    { 
      title: 'View Orders', 
      desc: 'Check recent orders', 
      link: ADMIN_ROUTES.ORDERS, 
      icon: ShoppingCart,
      color: 'purple'
    },
    { 
      title: 'Analytics', 
      desc: 'View detailed reports', 
      link: ADMIN_ROUTES.ANALYTICS, 
      icon: TrendingUp,
      color: 'yellow'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Message */}
      <div className={`p-6 rounded-lg ${
        isDarkMode ? 'bg-gray-800' : 'bg-white'
      } shadow-sm`}>
        <h1 className={`text-2xl font-bold mb-2 ${
          isDarkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Welcome to Admin Dashboard
        </h1>
        <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Here's an overview of your system status and recent activity.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className={`p-6 rounded-lg shadow-sm ${
                isDarkMode ? 'bg-gray-800' : 'bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm font-medium ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {stat.title}
                  </p>
                  <p className={`text-2xl font-bold ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {stat.value}
                  </p>
                  <p className="text-green-600 text-sm font-medium">
                    {stat.change}
                  </p>
                </div>
                <div className={`p-3 rounded-full bg-${stat.color}-100`}>
                  <Icon className={`h-6 w-6 text-${stat.color}-600`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className={`p-6 rounded-lg ${
        isDarkMode ? 'bg-gray-800' : 'bg-white'
      } shadow-sm`}>
        <h2 className={`text-lg font-semibold mb-4 ${
          isDarkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link
                key={index}
                to={action.link}
                className={`p-4 rounded-lg border-2 border-dashed transition-colors ${
                  isDarkMode 
                    ? 'border-gray-600 hover:border-gray-500 hover:bg-gray-700' 
                    : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg bg-${action.color}-100`}>
                    <Icon className={`h-5 w-5 text-${action.color}-600`} />
                  </div>
                  <div>
                    <h3 className={`font-medium ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {action.title}
                    </h3>
                    <p className={`text-sm ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {action.desc}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className={`p-6 rounded-lg ${
          isDarkMode ? 'bg-gray-800' : 'bg-white'
        } shadow-sm`}>
          <div className="flex items-center justify-between mb-4">
            <h2 className={`text-lg font-semibold ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Recent Activity
            </h2>
            <Link 
              to={ADMIN_ROUTES.ANALYTICS}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              View All
            </Link>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className={`p-2 rounded-full ${
                  activity.type === 'user' ? 'bg-blue-100' :
                  activity.type === 'product' ? 'bg-green-100' :
                  'bg-purple-100'
                }`}>
                  {activity.type === 'user' && <Users className="h-4 w-4 text-blue-600" />}
                  {activity.type === 'product' && <Package className="h-4 w-4 text-green-600" />}
                  {activity.type === 'order' && <ShoppingCart className="h-4 w-4 text-purple-600" />}
                </div>
                <div>
                  <p className={`font-medium ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {activity.action}
                  </p>
                  <p className={`text-sm ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Status */}
        <div className={`p-6 rounded-lg ${
          isDarkMode ? 'bg-gray-800' : 'bg-white'
        } shadow-sm`}>
          <h2 className={`text-lg font-semibold mb-4 ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            System Status
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
                Server Status
              </span>
              <span className="flex items-center gap-2 text-green-600">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                Online
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
                Database
              </span>
              <span className="flex items-center gap-2 text-green-600">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                Connected
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
                API Status
              </span>
              <span className="flex items-center gap-2 text-yellow-600">
                <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
                Maintenance
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
                Storage
              </span>
              <span className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
                78% Used
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
