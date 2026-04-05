import React, { useState } from 'react';
import { Home, BookOpen, TrendingUp, Cpu, LogOut, User, Layout, Activity, BarChart3, Bell } from 'lucide-react';
import { useSerialData } from './hooks/useSerialData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
export default function SmartKeeperDashboard({ onLogout }) {
  const [activeSection, setActiveSection] = useState('learn');
  const [activeTab, setActiveTab] = useState('about');
  const [showArchitectureModal, setShowArchitectureModal] = useState(false);
  const { sensorData, history, alerts, connected, error, connect, dismissAlert } = useSerialData();

  const learnTabs = [
    { id: 'about', name: 'About SmartKeeper', icon: Home },
    { id: 'benefits', name: 'Beekeeping Benefits', icon: TrendingUp },
    { id: 'basics', name: 'Bee & Hive Basics', icon: BookOpen },
    { id: 'iot', name: 'IoT Monitoring', icon: Cpu }
  ];

  const hivesTabs = [
    { id: 'overview', name: 'Overview', icon: Layout },
    { id: 'monitor', name: 'Live Monitor', icon: Activity },
    { id: 'analytics', name: 'Analytics', icon: BarChart3 },
    { id: 'alerts', name: 'Alerts', icon: Bell }
  ];

  const handleSectionChange = (section, defaultTab) => {
    setActiveSection(section);
    setActiveTab(defaultTab);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img 
               src="/smartkeeper-logo.png" 
               alt="SmartKeeper Logo" 
               className="w-12 h-12 object-contain"
            />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">SmartKeeper</h1>
              <p className="text-sm text-gray-500">Smart Bee Hive Monitoring System</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition">
              <User className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700 font-medium">Profile</span>
            </button>
            <div className="flex items-center space-x-4">
  {/* Add this button */}
  <button 
    onClick={() => setShowArchitectureModal(true)}
    className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition"
  >
    <Cpu className="w-5 h-5" />
    <span className="font-medium">How It Works?</span>
  </button>
  

  {/* ... rest of header */}
</div>
            <button 
              onClick={onLogout}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-red-50 text-red-600 transition"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-md overflow-y-auto">
          <div className="p-4">
            {/* Learn Section */}
            <div className="mb-6">
              <button
                onClick={() => handleSectionChange('learn', 'about')}
                className={`w-full flex items-center space-x-2 px-4 py-3 rounded-lg font-semibold text-left transition-all ${
                  activeSection === 'learn'
                    ? 'bg-purple-100 text-purple-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <BookOpen className="w-5 h-5" />
                <span>📚 Learn</span>
              </button>
              
              {activeSection === 'learn' && (
                <div className="mt-2 ml-4 space-y-1">
                  {learnTabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-sm transition-all ${
                          activeTab === tab.id
                            ? 'bg-amber-100 text-amber-700 font-medium'
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                       <Icon className="w-4 h-4" />
                        <span>{tab.name}</span>
                          {tab.id === 'alerts' && alerts.length > 0 && (
                          <span className="ml-auto bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                          {alerts.length}
                           </span>
                         )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* My Hives Section */}
            <div>
              <button
                onClick={() => handleSectionChange('hives', 'overview')}
                className={`w-full flex items-center space-x-2 px-4 py-3 rounded-lg font-semibold text-left transition-all ${
                  activeSection === 'hives'
                    ? 'bg-green-100 text-green-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Activity className="w-5 h-5" />
                <span>🐝 My Hives</span>
              </button>
              
              {activeSection === 'hives' && (
                <div className="mt-2 ml-4 space-y-1">
                  {hivesTabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-sm transition-all ${
                          activeTab === tab.id
                            ? 'bg-amber-100 text-amber-700 font-medium'
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{tab.name}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-8">
          {activeSection === 'learn' && (
            <>
              {activeTab === 'about' && <AboutContent />}
              {activeTab === 'benefits' && <BenefitsContent />}
              {activeTab === 'basics' && <BasicsContent />}
              {activeTab === 'iot' && <IoTContent />}
            </>
          )}

          {activeSection === 'hives' && (
            <>
              {activeTab === 'overview' && <OverviewContent sensorData={sensorData} connected={connected} alerts={alerts} history={history} />}
              {activeTab === 'monitor' && <MonitorContent sensorData={sensorData} connected={connected} error={error} connect={connect} />}
              {activeTab === 'analytics' && <AnalyticsContent history={history} />}
              
              {activeTab === 'alerts' && <AlertsContent alerts={alerts} dismissAlert={dismissAlert} connected={connected} />}
            </>
          )}
        </main>
      </div>
       {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-4 mt-auto">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-2 md:space-y-0">
            <p className="text-gray-600 text-sm flex items-center">
              <span className="mr-2">🐝</span>
              <span className="font-semibold text-amber-600">SmartKeeper</span>
              <span className="mx-2">–</span>
              <span>Empowering Sustainable Beekeeping</span>
            </p>
            <p className="text-gray-500 text-xs">
              © 2026 SmartKeeper Team • GV Acharya Institute of Engineering
            </p>
          </div>
        </div>
      </footer>


      {/* Architecture Modal */}
      {showArchitectureModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-gray-800">How SmartKeeper Works?</h2>
                <button 
                  onClick={() => setShowArchitectureModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Architecture Diagram */}
              <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-8 mb-6">
                <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
                  {/* Step 1: Sensors */}
                  <div className="flex-1 text-center">
                    <div className="w-20 h-20 mx-auto bg-orange-500 rounded-full flex items-center justify-center mb-3 shadow-lg">
                      <span className="text-3xl">🌡️</span>
                    </div>
                    <h3 className="font-bold text-gray-800 mb-2">Sensors</h3>
                    <p className="text-sm text-gray-600">Temperature, Humidity, Weight, Sound</p>
                  </div>

                  {/* Arrow */}
                  <div className="text-4xl text-purple-500 rotate-90 md:rotate-0">→</div>

                  {/* Step 2: Microcontroller */}
                  <div className="flex-1 text-center">
                    <div className="w-20 h-20 mx-auto bg-purple-500 rounded-full flex items-center justify-center mb-3 shadow-lg">
                      <Cpu className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-800 mb-2">ESP32/IoT Device</h3>
                    <p className="text-sm text-gray-600">Data Collection & Processing</p>
                  </div>

                  {/* Arrow */}
                  <div className="text-4xl text-purple-500 rotate-90 md:rotate-0">→</div>

                  {/* Step 3: Cloud */}
                  <div className="flex-1 text-center">
                    <div className="w-20 h-20 mx-auto bg-blue-500 rounded-full flex items-center justify-center mb-3 shadow-lg">
                      <span className="text-3xl">☁️</span>
                    </div>
                    <h3 className="font-bold text-gray-800 mb-2">Cloud Server</h3>
                    <p className="text-sm text-gray-600">Database & Analytics</p>
                  </div>

                  {/* Arrow */}
                  <div className="text-4xl text-purple-500 rotate-90 md:rotate-0">→</div>

                  {/* Step 4: Dashboard */}
                  <div className="flex-1 text-center">
                    <div className="w-20 h-20 mx-auto bg-green-500 rounded-full flex items-center justify-center mb-3 shadow-lg">
                      <span className="text-3xl">📊</span>
                    </div>
                    <h3 className="font-bold text-gray-800 mb-2">Dashboard</h3>
                    <p className="text-sm text-gray-600">Web & Mobile App</p>
                  </div>
                </div>
              </div>

              {/* Detailed Steps */}
              <div className="space-y-4">
                <div className="bg-orange-50 rounded-lg p-4 border-l-4 border-orange-500">
                  <h4 className="font-bold text-gray-800 mb-2">1. Sensor Layer</h4>
                  <p className="text-sm text-gray-600">
                    DHT22 sensors measure temperature and humidity, HX711 load cells track weight changes, 
                    and sound sensors detect colony activity patterns.
                  </p>
                </div>

                <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500">
                  <h4 className="font-bold text-gray-800 mb-2">2. IoT Device (ESP32)</h4>
                  <p className="text-sm text-gray-600">
                    Microcontroller collects sensor data every 30 seconds, processes it, and transmits 
                    to cloud server via WiFi using MQTT protocol.
                  </p>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
                  <h4 className="font-bold text-gray-800 mb-2">3. Cloud Backend</h4>
                  <p className="text-sm text-gray-600">
                    Node.js server receives data, stores in MongoDB database, runs analytics algorithms, 
                    and triggers alerts when thresholds are exceeded.
                  </p>
                </div>

                <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
                  <h4 className="font-bold text-gray-800 mb-2">4. User Interface</h4>
                  <p className="text-sm text-gray-600">
                    React dashboard displays live data, historical trends, and AI-powered insights. 
                    Beekeepers receive instant SMS/Email alerts for critical issues.
                  </p>
                </div>
              </div>

              {/* Technologies Used */}
              <div className="mt-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-6">
                <h4 className="font-bold text-gray-800 mb-4 text-center">Technologies Used</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div>
                    <p className="font-semibold text-gray-800">Frontend</p>
                    <p className="text-sm text-gray-600">React.js, Tailwind CSS</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Backend</p>
                    <p className="text-sm text-gray-600">Node.js, Express</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Database</p>
                    <p className="text-sm text-gray-600">MongoDB</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">IoT</p>
                    <p className="text-sm text-gray-600">ESP32, MQTT</p>
                  </div>
                </div>
              </div>

              {/* Close Button */}
              <div className="mt-6 text-center">
                <button 
                  onClick={() => setShowArchitectureModal(false)}
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-lg hover:shadow-lg transition"
                >
                  Got It!
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>

      
    
    
  );
}

// Learn Section Components (Keep existing ones)
function AboutContent() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">About SmartKeeper</h2>
      
      <div className="prose max-w-none">
        <p className="text-lg text-gray-700 leading-relaxed">
          SmartKeeper is an advanced IoT-based beehive monitoring system designed to revolutionize modern beekeeping. 
          By combining cutting-edge sensor technology with real-time data analytics, we empower beekeepers to make 
          informed decisions and optimize their hive management practices.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
          <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mb-4">
            <Cpu className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Real-Time Monitoring</h3>
          <p className="text-gray-600">
            Track temperature, humidity, weight, and sound patterns in real-time. Get instant alerts when conditions 
            deviate from optimal ranges.
          </p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
          <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Data-Driven Insights</h3>
          <p className="text-gray-600">
            Analyze historical trends and patterns to predict honey production, detect diseases early, and optimize 
            hive placement for maximum yield.
          </p>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg p-6 border border-amber-200">
          <div className="w-12 h-12 bg-amber-500 rounded-lg flex items-center justify-center mb-4">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Educational Resources</h3>
          <p className="text-gray-600">
            Access comprehensive guides on beekeeping best practices, bee biology, and how to interpret your sensor 
            data for optimal hive health.
          </p>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
          <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
            <Home className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Remote Management</h3>
          <p className="text-gray-600">
            Monitor multiple hives from anywhere using our web and mobile platforms. Perfect for commercial beekeepers 
            managing distributed apiaries.
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-6 mt-8 border-l-4 border-indigo-500">
        <h3 className="text-xl font-bold text-gray-800 mb-2">Our Mission</h3>
        <p className="text-gray-700">
          To make beekeeping more efficient, sustainable, and profitable by bridging the gap between traditional 
          practices and modern technology. We believe that informed beekeepers create healthier colonies, leading 
          to better pollination services and higher quality honey production.
        </p>
      </div>
    </div>
  );
}

function BenefitsContent() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">Beekeeping Benefits</h2>

      {/* ECONOMIC BENEFITS SECTION */}
      <div className="space-y-8">
        <section>
          <h3 className="text-2xl font-bold text-purple-700 mb-4 flex items-center">
            <span className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3 text-lg">💰</span>
            Economic Benefits
          </h3>

          {/* Honey Production Income */}
          <div className="bg-purple-50 rounded-lg p-6 border border-purple-200 mb-4">
            <h4 className="font-bold text-lg text-gray-800 mb-3 flex items-center">
              <span className="mr-2">🍯</span>
              Honey Production Income
            </h4>
            <p className="text-gray-700 mb-4">
              A well-maintained hive produces <strong>30–60 kg of honey per year</strong>, depending on flora, season, and hive strength. 
              Premium varieties such as forest honey, organic honey, and monofloral honey command higher prices.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white rounded p-4">
                <h5 className="font-semibold text-gray-800 mb-2">Market Prices</h5>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Local market: <strong>₹300–500 per kg</strong></li>
                  <li>• Premium/export quality: <strong>₹600–800 per kg</strong></li>
                </ul>
              </div>
              <div className="bg-white rounded p-4">
                <h5 className="font-semibold text-gray-800 mb-2">Smart Monitoring Helps</h5>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Optimize harvest timing</li>
                  <li>• Reduce over-harvesting</li>
                  <li>• Improve honey quality</li>
                </ul>
              </div>
            </div>

            <div className="bg-purple-100 rounded p-3">
              <p className="text-sm text-purple-800"><strong>Key Advantage:</strong> Predictable and scalable yearly income.</p>
            </div>
          </div>

          {/* Pollination Services */}
          <div className="bg-purple-50 rounded-lg p-6 border border-purple-200 mb-4">
            <h4 className="font-bold text-lg text-gray-800 mb-3 flex items-center">
              <span className="mr-2">🌸</span>
              Pollination Services
            </h4>
            <p className="text-gray-700 mb-4">
              Beekeepers can rent hives to farmers during flowering seasons, providing essential pollination services 
              without honey extraction.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white rounded p-4">
                <h5 className="font-semibold text-gray-800 mb-2">Common Crops</h5>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Apples, almonds, sunflower</li>
                  <li>• Mustard, cotton</li>
                  <li>• Various vegetables</li>
                </ul>
              </div>
              <div className="bg-white rounded p-4">
                <h5 className="font-semibold text-gray-800 mb-2">Earnings</h5>
                <p className="text-sm text-gray-600">
                  <strong>₹2,000–5,000</strong> per hive per season
                </p>
              </div>
            </div>

            <div className="bg-white rounded p-4 mb-4">
              <h5 className="font-semibold text-gray-800 mb-2">Smart Hive Tracking Ensures</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Colony health during transport</li>
                <li>• Temperature & stress monitoring</li>
                <li>• Higher pollination efficiency</li>
              </ul>
            </div>

            <div className="bg-purple-100 rounded p-3">
              <p className="text-sm text-purple-800"><strong>Key Advantage:</strong> Seasonal income without honey extraction.</p>
            </div>
          </div>

          {/* By-Products Value */}
          <div className="bg-purple-50 rounded-lg p-6 border border-purple-200">
            <h4 className="font-bold text-lg text-gray-800 mb-3 flex items-center">
              <span className="mr-2">🎁</span>
              By-Products Value
            </h4>
            <p className="text-gray-700 mb-4">
              Bees produce multiple valuable by-products that create additional income streams from a single hive.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white rounded p-4">
                <h5 className="font-semibold text-gray-800 mb-2">Main By-Products</h5>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li><strong>Beeswax:</strong> Cosmetics, candles, pharmaceuticals</li>
                  <li><strong>Propolis:</strong> Medicinal and immunity products</li>
                  <li><strong>Royal Jelly:</strong> High-value health supplement</li>
                  <li><strong>Pollen:</strong> Protein-rich dietary supplement</li>
                </ul>
              </div>
              <div className="bg-white rounded p-4">
                <h5 className="font-semibold text-gray-800 mb-2">Market Value</h5>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Beeswax: <strong>₹800–1,200 per kg</strong></li>
                  <li>• Propolis & royal jelly: Premium prices in niche markets</li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded p-4 mb-4">
              <h5 className="font-semibold text-gray-800 mb-2">Smart Systems Help Identify</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Optimal harvesting cycles</li>
                <li>• Colony stress levels to avoid over-extraction</li>
              </ul>
            </div>

            <div className="bg-purple-100 rounded p-3">
              <p className="text-sm text-purple-800"><strong>Key Advantage:</strong> Multiple income streams from a single hive.</p>
            </div>
          </div>
        </section>

        {/* AGRICULTURAL BENEFITS SECTION */}
        <section>
          <h3 className="text-2xl font-bold text-green-700 mb-4 flex items-center">
            <span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3 text-lg">🌾</span>
            Agricultural Benefits
          </h3>

          {/* Crop Yield Increase */}
          <div className="bg-green-50 rounded-lg p-6 border border-green-200 mb-4">
            <h4 className="font-bold text-lg text-gray-800 mb-3 flex items-center">
              <span className="text-2xl mr-2">✓</span>
              Crop Yield Increase
            </h4>
            <p className="text-gray-700 mb-4">
              Bee pollination significantly improves crop quality and quantity, leading to substantial yield improvements.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white rounded p-4">
                <h5 className="font-semibold text-gray-800 mb-2">Improvements</h5>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Enhanced fruit size</li>
                  <li>• Better seed quality</li>
                  <li>• Uniform crop development</li>
                  <li>• <strong>20–50% yield increase</strong></li>
                </ul>
              </div>
              <div className="bg-white rounded p-4">
                <h5 className="font-semibold text-gray-800 mb-2">Major Beneficiary Crops</h5>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li><strong>Fruits:</strong> Apples, mango, berries</li>
                  <li><strong>Oilseeds:</strong> Sunflower, mustard</li>
                  <li><strong>Vegetables:</strong> Cucumber, pumpkin</li>
                </ul>
              </div>
            </div>

            <div className="bg-green-100 rounded p-3">
              <p className="text-sm text-green-800">
                <strong>Smart Advantage:</strong> Data-driven hive placement improves pollination efficiency.
              </p>
            </div>
          </div>

          {/* Environmental Impact */}
          <div className="bg-green-50 rounded-lg p-6 border border-green-200 mb-4">
            <h4 className="font-bold text-lg text-gray-800 mb-3 flex items-center">
              <span className="text-2xl mr-2">🌍</span>
              Environmental Impact
            </h4>
            <p className="text-gray-700 mb-4">
              Bees pollinate <strong>~75% of global food crops</strong>, making them essential for ecosystem health 
              and food security worldwide.
            </p>
            
            <div className="bg-white rounded p-4 mb-4">
              <h5 className="font-semibold text-gray-800 mb-2">Their Activity</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Maintains biodiversity</li>
                <li>• Supports wild plant reproduction</li>
                <li>• Prevents ecosystem imbalance</li>
              </ul>
            </div>

            <div className="bg-white rounded p-4 mb-4">
              <h5 className="font-semibold text-gray-800 mb-2">Smart Monitoring Helps</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Detect declining bee populations early</li>
                <li>• Reduce colony losses</li>
                <li>• Promote conservation-friendly practices</li>
              </ul>
            </div>

            <div className="bg-green-100 rounded p-3">
              <p className="text-sm text-green-800">
                <strong>Impact:</strong> Long-term ecological stability and food security.
              </p>
            </div>
          </div>

          {/* Sustainable Farming */}
          <div className="bg-green-50 rounded-lg p-6 border border-green-200">
            <h4 className="font-bold text-lg text-gray-800 mb-3 flex items-center">
              <span className="text-2xl mr-2">♻️</span>
              Sustainable Farming
            </h4>
            <p className="text-gray-700 mb-4">
              Beekeeping promotes environmentally friendly agricultural practices and reduces dependency on harmful chemicals.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white rounded p-4">
                <h5 className="font-semibold text-gray-800 mb-2">Reduces Dependency On</h5>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Chemical pesticides</li>
                  <li>• Artificial pollination methods</li>
                </ul>
              </div>
              <div className="bg-white rounded p-4">
                <h5 className="font-semibold text-gray-800 mb-2">Encourages</h5>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Organic farming</li>
                  <li>• Natural pest control</li>
                  <li>• Soil health improvement</li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded p-4 mb-4">
              <h5 className="font-semibold text-gray-800 mb-2">Smart Systems Provide</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Early warning of pesticide exposure</li>
                <li>• Real-time hive health alerts</li>
              </ul>
            </div>

            <div className="bg-green-100 rounded p-3">
              <p className="text-sm text-green-800">
                <strong>Result:</strong> Cleaner agriculture with lower environmental damage.
              </p>
            </div>
          </div>
        </section>

        {/* BUSINESS OPPORTUNITIES SECTION */}
        <section>
          <h3 className="text-2xl font-bold text-amber-700 mb-4 flex items-center">
            <span className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center mr-3 text-lg">📈</span>
            Business Opportunities
          </h3>

          {/* Commercial Beekeeping */}
          <div className="bg-amber-50 rounded-lg p-6 border border-amber-200 mb-4">
            <h4 className="font-bold text-lg text-gray-800 mb-3 flex items-center">
              <span className="mr-2">🏭</span>
              Commercial Beekeeping
            </h4>
            <p className="text-gray-700 mb-4">
              Scalable from <strong>10 to 100+ hives</strong> with proper management and smart monitoring systems.
            </p>
            
            <div className="bg-white rounded p-4 mb-4">
              <h5 className="font-semibold text-gray-800 mb-2">Annual Revenue Potential in India</h5>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Small scale (10-30 hives): <strong>₹2–5 lakhs</strong></li>
                <li>• Medium scale (30-70 hives): <strong>₹5–15 lakhs</strong></li>
                <li>• Large scale (70+ hives): <strong>₹15–50+ lakhs</strong></li>
              </ul>
            </div>

            <div className="bg-white rounded p-4 mb-4">
              <h5 className="font-semibold text-gray-800 mb-2">Smart Harvesting Systems Enable</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Centralized monitoring</li>
                <li>• Reduced labor cost</li>
                <li>• Predictive maintenance of hives</li>
              </ul>
            </div>

            <div className="bg-amber-100 rounded-lg p-4">
              <h5 className="font-bold text-gray-800 mb-3">📈 Investment ROI</h5>
              <p className="text-sm text-gray-700 mb-3">
                Initial investment includes hives, bees, basic equipment, and sensors.
              </p>
              <div className="bg-white rounded p-3 mb-3">
                <p className="text-sm text-gray-700">
                  <strong>ROI Timeline:</strong> 2–3 years with proper management
                </p>
              </div>
              <div className="bg-white rounded p-3">
                <h6 className="font-semibold text-gray-800 mb-1 text-sm">Smart Systems Reduce</h6>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>• Colony loss risk</li>
                  <li>• Manual inspection cost</li>
                  <li>• Operational inefficiencies</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Market Demand */}
          <div className="bg-amber-50 rounded-lg p-6 border border-amber-200">
            <h4 className="font-bold text-lg text-gray-800 mb-3 flex items-center">
              <span className="mr-2">📊</span>
              Market Demand
            </h4>
            <p className="text-gray-700 mb-4">
              India's honey market is experiencing rapid growth, driven by health-conscious consumers and 
              expanding export opportunities.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white rounded p-4">
                <h5 className="font-semibold text-gray-800 mb-2">Market Growth</h5>
                <p className="text-sm text-gray-600 mb-2">
                  Annual growth rate: <strong>~15%</strong>
                </p>
                <h6 className="font-semibold text-gray-800 mb-1 text-sm">Increasing Demand From</h6>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Health-conscious consumers</li>
                  <li>• Ayurveda & herbal medicine</li>
                  <li>• Organic product markets</li>
                </ul>
              </div>
              <div className="bg-white rounded p-4">
                <h5 className="font-semibold text-gray-800 mb-2">Export Destinations</h5>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• United Arab Emirates</li>
                  <li>• United States</li>
                  <li>• Europe</li>
                  <li>• Middle East</li>
                </ul>
              </div>
            </div>

            <div className="bg-amber-100 rounded-lg p-4">
              <h5 className="font-bold text-gray-800 mb-3">🚀 Growing Sectors</h5>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="bg-white rounded p-3">
                  <h6 className="font-semibold text-gray-800 mb-1 text-sm">High-Growth Segments</h6>
                  <ul className="text-xs text-gray-600 space-y-1">
                    <li>• Organic honey</li>
                    <li>• Medicinal & infused honey</li>
                    <li>• Cosmetic-grade beeswax</li>
                    <li>• Bee-based wellness products</li>
                  </ul>
                </div>
                <div className="bg-white rounded p-3">
                  <h6 className="font-semibold text-gray-800 mb-1 text-sm">Smart Systems Ensure</h6>
                  <ul className="text-xs text-gray-600 space-y-1">
                    <li>• Quality consistency</li>
                    <li>• Traceability for exports</li>
                    <li>• Compliance with standards</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function BasicsContent() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">Bee & Hive Basics</h2>

      {/* UNDERSTANDING THE BEE COLONY */}
      <div className="space-y-8">
        <section>
          <h3 className="text-2xl font-bold text-indigo-700 mb-4">Understanding the Bee Colony</h3>
          
          {/* Queen Bee */}
          <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-lg p-6 border-2 border-amber-200 mb-4">
            <div className="flex items-center mb-3">
              <div className="text-4xl mr-3">👑</div>
              <h4 className="font-bold text-xl text-gray-800">Queen Bee</h4>
            </div>
            
            <div className="bg-white rounded-lg p-4 mb-4">
              <h5 className="font-semibold text-gray-800 mb-2">Core Role</h5>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• The <strong>only fertile female</strong> in the hive</li>
                <li>• Responsible for <strong>reproduction and colony continuity</strong></li>
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white rounded-lg p-4">
                <h5 className="font-semibold text-gray-800 mb-2">Key Functions</h5>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Lays <strong>1,500–2,000 eggs daily</strong></li>
                  <li>• Releases pheromones that:</li>
                  <li className="ml-4">- Maintain social order</li>
                  <li className="ml-4">- Prevent worker egg-laying</li>
                  <li className="ml-4">- Keep colony unified</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h5 className="font-semibold text-gray-800 mb-2">Lifespan & Issues</h5>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Lives <strong>3–5 years</strong></li>
                  <li>• Productivity declines after 2 years</li>
                  <li>• Weak queen leads to:</li>
                  <li className="ml-4">- Reduced brood</li>
                  <li className="ml-4">- Aggressive colony</li>
                  <li className="ml-4">- Potential collapse</li>
                </ul>
              </div>
            </div>

            <div className="bg-amber-100 rounded p-3">
              <p className="text-sm text-amber-900">
                <strong>🎯 Smart System Relevance:</strong> Reduced egg-laying patterns can indicate queen failure. 
                Temperature & brood data help predict queen health early.
              </p>
            </div>
          </div>

          {/* Worker Bees */}
          <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg p-6 border-2 border-orange-200 mb-4">
            <div className="flex items-center mb-3">
              <div className="text-4xl mr-3">👷</div>
              <h4 className="font-bold text-xl text-gray-800">Worker Bees</h4>
            </div>
            
            <div className="bg-white rounded-lg p-4 mb-4">
              <h5 className="font-semibold text-gray-800 mb-2">Core Role</h5>
              <p className="text-sm text-gray-700">
                Sterile female bees that <strong>run the entire hive</strong>
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 mb-4">
              <h5 className="font-semibold text-gray-800 mb-3">Life Cycle Duties (Age-Based)</h5>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex items-start">
                  <span className="font-semibold mr-2">0–3 days:</span>
                  <span>Clean cells, maintain hygiene</span>
                </div>
                <div className="flex items-start">
                  <span className="font-semibold mr-2">4–10 days:</span>
                  <span>Feed larvae and queen (royal jelly)</span>
                </div>
                <div className="flex items-start">
                  <span className="font-semibold mr-2">11–18 days:</span>
                  <span>Produce wax, build comb, store honey</span>
                </div>
                <div className="flex items-start">
                  <span className="font-semibold mr-2">19+ days:</span>
                  <span>Forage nectar, pollen, water, resin</span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white rounded-lg p-4">
                <h5 className="font-semibold text-gray-800 mb-2">Population</h5>
                <p className="text-sm text-gray-600">
                  <strong>20,000–60,000</strong> workers per hive
                </p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h5 className="font-semibold text-gray-800 mb-2">Lifespan</h5>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Summer: <strong>5–6 weeks</strong></li>
                  <li>• Winter: <strong>4–6 months</strong></li>
                </ul>
              </div>
            </div>

            <div className="bg-orange-100 rounded p-3">
              <p className="text-sm text-orange-900">
                <strong>🎯 Smart System Relevance:</strong> Activity sensors track foraging patterns. 
                Reduced movement may signal disease or poisoning.
              </p>
            </div>
          </div>

          {/* Drone Bees */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 border-2 border-blue-200">
            <div className="flex items-center mb-3">
              <div className="text-4xl mr-3">🛩</div>
              <h4 className="font-bold text-xl text-gray-800">Drone Bees</h4>
            </div>
            
            <div className="bg-white rounded-lg p-4 mb-4">
              <h5 className="font-semibold text-gray-800 mb-2">Core Role</h5>
              <p className="text-sm text-gray-700">
                Male bees whose sole function is <strong>mating with a virgin queen</strong>
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white rounded-lg p-4">
                <h5 className="font-semibold text-gray-800 mb-2">Characteristics</h5>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• No stinger → cannot defend hive</li>
                  <li>• Do not forage or produce wax</li>
                  <li>• Fed by worker bees</li>
                  <li>• Present mainly in spring/summer</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h5 className="font-semibold text-gray-800 mb-2">Seasonal Behavior</h5>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Expelled in autumn to conserve resources</li>
                  <li>• Their presence indicates healthy reproductive phase</li>
                </ul>
              </div>
            </div>

            <div className="bg-blue-100 rounded p-3">
              <p className="text-sm text-blue-900">
                <strong>🎯 Smart System Relevance:</strong> Drone population spikes help identify swarm readiness.
              </p>
            </div>
          </div>
        </section>

        {/* HIVE LIFECYCLE & SEASONAL PATTERNS */}
        <section>
          <h3 className="text-2xl font-bold text-purple-700 mb-4">Hive Lifecycle & Seasonal Patterns</h3>
          <div className="bg-purple-50 rounded-lg p-6 border border-purple-200">
            <div className="space-y-6">
              {/* Spring */}
              <div className="bg-white rounded-lg p-5">
                <h4 className="font-bold text-lg text-gray-800 mb-3 flex items-center">
                  <span className="text-2xl mr-2">🌸</span>
                  Spring (March–May)
                </h4>
                
                <div className="grid md:grid-cols-3 gap-4 mb-3">
                  <div>
                    <h5 className="font-semibold text-gray-800 mb-2 text-sm">Hive Activity</h5>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Rapid population growth</li>
                      <li>• Queen increases egg-laying</li>
                      <li>• Strong nectar/pollen flow</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800 mb-2 text-sm">Beekeeper Actions</h5>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Frequent inspections</li>
                      <li>• Add supers for expansion</li>
                      <li>• Prevent swarming</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800 mb-2 text-sm">Smart Advantage</h5>
                    <p className="text-sm text-gray-600">
                      Growth analytics identify overcrowding early
                    </p>
                  </div>
                </div>
              </div>

              {/* Summer */}
              <div className="bg-white rounded-lg p-5">
                <h4 className="font-bold text-lg text-gray-800 mb-3 flex items-center">
                  <span className="text-2xl mr-2">☀️</span>
                  Summer (June–August)
                </h4>
                
                <div className="grid md:grid-cols-3 gap-4 mb-3">
                  <div>
                    <h5 className="font-semibold text-gray-800 mb-2 text-sm">Hive Activity</h5>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Peak honey production</li>
                      <li>• Colony at maximum strength</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800 mb-2 text-sm">Beekeeper Actions</h5>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Regular honey harvesting</li>
                      <li>• Monitor ventilation</li>
                      <li>• Watch for swarm signals</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800 mb-2 text-sm">Smart Advantage</h5>
                    <p className="text-sm text-gray-600">
                      Temperature alerts prevent overheating; weight sensors optimize harvest timing
                    </p>
                  </div>
                </div>
              </div>

              {/* Autumn */}
              <div className="bg-white rounded-lg p-5">
                <h4 className="font-bold text-lg text-gray-800 mb-3 flex items-center">
                  <span className="text-2xl mr-2">🍂</span>
                  Autumn (September–November)
                </h4>
                
                <div className="grid md:grid-cols-3 gap-4 mb-3">
                  <div>
                    <h5 className="font-semibold text-gray-800 mb-2 text-sm">Hive Activity</h5>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Reduced brood rearing</li>
                      <li>• Workers expel drones</li>
                      <li>• Honey storage increases</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800 mb-2 text-sm">Beekeeper Actions</h5>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Feed sugar syrup if needed</li>
                      <li>• Treat for mites/diseases</li>
                      <li>• Reduce hive entrances</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800 mb-2 text-sm">Smart Advantage</h5>
                    <p className="text-sm text-gray-600">
                      Consumption trends predict winter survival chances
                    </p>
                  </div>
                </div>
              </div>

              {/* Winter */}
              <div className="bg-white rounded-lg p-5">
                <h4 className="font-bold text-lg text-gray-800 mb-3 flex items-center">
                  <span className="text-2xl mr-2">❄️</span>
                  Winter (December–February)
                </h4>
                
                <div className="grid md:grid-cols-3 gap-4 mb-3">
                  <div>
                    <h5 className="font-semibold text-gray-800 mb-2 text-sm">Hive Activity</h5>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Bees cluster for warmth</li>
                      <li>• Minimal movement</li>
                      <li>• Queen stops/reduces laying</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800 mb-2 text-sm">Beekeeper Actions</h5>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Minimal disturbance</li>
                      <li>• Check food levels externally</li>
                      <li>• Insulate hive if needed</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800 mb-2 text-sm">Smart Advantage</h5>
                    <p className="text-sm text-gray-600">
                      Remote monitoring avoids unnecessary hive opening
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COMMON CHALLENGES & SOLUTIONS */}
        <section>
          <h3 className="text-2xl font-bold text-red-700 mb-4">Common Challenges & Solutions</h3>
          
          {/* Varroa Mites */}
          <div className="bg-red-50 rounded-lg p-6 border-l-4 border-red-500 mb-4">
            <h4 className="font-bold text-lg text-gray-800 mb-3 flex items-center">
              <span className="text-2xl mr-2">🦠</span>
              Varroa Mites
            </h4>
            
            <div className="grid md:grid-cols-3 gap-4 mb-3">
              <div className="bg-white rounded p-4">
                <h5 className="font-semibold text-gray-800 mb-2 text-sm">Problem</h5>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• External parasites</li>
                  <li>• Feed on larvae & adults</li>
                  <li>• Spread viruses</li>
                  <li>• Weaken immunity</li>
                </ul>
              </div>
              <div className="bg-white rounded p-4">
                <h5 className="font-semibold text-gray-800 mb-2 text-sm">Warning Signs</h5>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Deformed wings</li>
                  <li>• Reduced brood</li>
                  <li>• Declining population</li>
                </ul>
              </div>
              <div className="bg-white rounded p-4">
                <h5 className="font-semibold text-gray-800 mb-2 text-sm">Solutions</h5>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Sticky board monitoring</li>
                  <li>• Organic acids treatment</li>
                  <li>• Drone brood removal</li>
                </ul>
              </div>
            </div>

            <div className="bg-red-100 rounded p-3">
              <p className="text-sm text-red-900">
                <strong>🔗 Smart Integration:</strong> Early detection through population drop analytics
              </p>
            </div>
          </div>

          {/* Wax Moths */}
          <div className="bg-orange-50 rounded-lg p-6 border-l-4 border-orange-500 mb-4">
            <h4 className="font-bold text-lg text-gray-800 mb-3 flex items-center">
              <span className="text-2xl mr-2">🐛</span>
              Wax Moths
            </h4>
            
            <div className="grid md:grid-cols-3 gap-4 mb-3">
              <div className="bg-white rounded p-4">
                <h5 className="font-semibold text-gray-800 mb-2 text-sm">Problem</h5>
                <p className="text-sm text-gray-600">
                  Larvae destroy combs in weak or stored hives
                </p>
              </div>
              <div className="bg-white rounded p-4">
                <h5 className="font-semibold text-gray-800 mb-2 text-sm">Warning Signs</h5>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Webbing on frames</li>
                  <li>• Damaged comb structure</li>
                </ul>
              </div>
              <div className="bg-white rounded p-4">
                <h5 className="font-semibold text-gray-800 mb-2 text-sm">Solutions</h5>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Maintain strong colonies</li>
                  <li>• Proper frame storage</li>
                  <li>• Freeze infected frames</li>
                </ul>
              </div>
            </div>

            <div className="bg-orange-100 rounded p-3">
              <p className="text-sm text-orange-900">
                <strong>🔗 Smart Integration:</strong> Hive strength data helps predict vulnerability
              </p>
            </div>
          </div>

          {/* Predators & Theft */}
          <div className="bg-yellow-50 rounded-lg p-6 border-l-4 border-yellow-500">
            <h4 className="font-bold text-lg text-gray-800 mb-3 flex items-center">
              <span className="text-2xl mr-2">🛑</span>
              Predators & Theft
            </h4>
            
            <div className="grid md:grid-cols-3 gap-4 mb-3">
              <div className="bg-white rounded p-4">
                <h5 className="font-semibold text-gray-800 mb-2 text-sm">Problem</h5>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Wasps, ants, birds, bears</li>
                  <li>• Human theft of hives</li>
                  <li>• Honey theft</li>
                </ul>
              </div>
              <div className="bg-white rounded p-4">
                <h5 className="font-semibold text-gray-800 mb-2 text-sm">Solutions</h5>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Hive stands & barriers</li>
                  <li>• Electric fencing</li>
                  <li>• GPS tracking & geofencing</li>
                </ul>
              </div>
              <div className="bg-white rounded p-4">
                <h5 className="font-semibold text-gray-800 mb-2 text-sm">Smart Integration</h5>
                <p className="text-sm text-gray-600">
                  Motion alerts and location tracking prevent losses
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BEST PRACTICES */}
        <section>
          <h3 className="text-2xl font-bold text-green-700 mb-4">Best Practices for Hive Management</h3>
          <div className="bg-green-50 rounded-lg p-6 border border-green-200">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-5">
                <div className="flex items-center mb-3">
                  <span className="text-2xl mr-2">🔍</span>
                  <h4 className="font-bold text-gray-800">Regular Inspections</h4>
                </div>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Inspect every <strong>7–10 days</strong> in active seasons</li>
                  <li>• Check queen presence and brood pattern</li>
                  <li>• Look for disease signs</li>
                  <li>• Assess food stores</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-5">
                <div className="flex items-center mb-3">
                  <span className="text-2xl mr-2">🌬</span>
                  <h4 className="font-bold text-gray-800">Proper Ventilation</h4>
                </div>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Maintain brood temp at <strong>32–35°C</strong></li>
                  <li>• Prevent moisture buildup</li>
                  <li>• Essential during summer and winter</li>
                  <li>• Ensure adequate airflow</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-5">
                <div className="flex items-center mb-3">
                  <span className="text-2xl mr-2">🧼</span>
                  <h4 className="font-bold text-gray-800">Disease Prevention</h4>
                </div>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Replace old comb every <strong>2–3 years</strong></li>
                  <li>• Sanitize tools between hives</li>
                  <li>• Isolate infected colonies immediately</li>
                  <li>• Practice good apiary hygiene</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-5">
                <div className="flex items-center mb-3">
                  <span className="text-2xl mr-2">🗓</span>
                  <h4 className="font-bold text-gray-800">Seasonal Management</h4>
                </div>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Adjust feeding based on season</li>
                  <li>• Modify hive space as needed</li>
                  <li>• Adapt protection measures</li>
                  <li>• Align with local climate conditions</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
function IoTContent() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">IoT Monitoring Explained</h2>

      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border-l-4 border-blue-500 mb-6">
        <p className="text-lg text-gray-700">
          SmartKeeper uses advanced sensors to monitor critical hive parameters 24/7. Understanding what each 
          sensor measures and why it matters helps you make informed decisions for optimal hive health.
        </p>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-lg border-2 border-orange-200 p-6">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mr-4">
              <span className="text-2xl">🌡️</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Temperature Monitoring</h3>
              <p className="text-sm text-gray-500">Optimal Range: 32-35°C (brood area)</p>
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <h4 className="font-semibold text-gray-800 mb-1">Why It Matters:</h4>
              <p className="text-gray-600 text-sm">
                Bees maintain precise temperatures for brood development. Deviations indicate queen issues, 
                disease, or inadequate colony strength.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-1">Alert Triggers:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Below 30°C: Weak colony or queen failure</li>
                <li>• Above 37°C: Poor ventilation or overheating risk</li>
                <li>• Rapid fluctuations: Colony stress or external threats</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border-2 border-blue-200 p-6">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mr-4">
              <span className="text-2xl">💧</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Humidity Monitoring</h3>
              <p className="text-sm text-gray-500">Optimal Range: 50-60%</p>
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <h4 className="font-semibold text-gray-800 mb-1">Why It Matters:</h4>
              <p className="text-gray-600 text-sm">
                Proper humidity prevents honey fermentation and mold growth. Too low causes honey crystallization; 
                too high promotes disease.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-1">Alert Triggers:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Below 40%: Risk of honey crystallization</li>
                <li>• Above 70%: Moisture buildup, mold risk</li>
                <li>• Seasonal adjustments needed for winter/summer</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border-2 border-purple-200 p-6">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mr-4">
              <span className="text-2xl">⚖️</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Weight Monitoring</h3>
              <p className="text-sm text-gray-500">Tracks: Honey stores, colony growth, nectar flow</p>
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <h4 className="font-semibold text-gray-800 mb-1">Why It Matters:</h4>
              <p className="text-gray-600 text-sm">
                Weight changes indicate honey production, food consumption, and potential issues like swarming or theft. 
                Daily weight gain shows nectar flow strength.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-1">Alert Triggers:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Sudden drop (2+ kg): Possible theft or swarm departure</li>
                <li>• Steady decline: Insufficient food stores, feed immediately</li>
                <li>• Rapid gain: Active nectar flow, prepare for harvest</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border-2 border-green-200 p-6">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mr-4">
              <span className="text-2xl">🔊</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Sound/Vibration Monitoring</h3>
              <p className="text-sm text-gray-500">Analyzes: Colony activity, swarming, queen status</p>
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <h4 className="font-semibold text-gray-800 mb-1">Why It Matters:</h4>
              <p className="text-gray-600 text-sm">
                Colony sounds reveal health status. Queenless hives produce distinct roaring sounds. 
                Swarming preparations create specific buzzing patterns detectable by AI analysis.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-1">Alert Triggers:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Roaring sound: Queenless colony requiring immediate attention</li>
                <li>• High-pitched buzzing: Swarming imminent within 24-48 hours</li>
                <li>• Reduced activity: Weak colony or disease presence</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg p-6 border-l-4 border-amber-500">
          <h3 className="text-xl font-bold text-gray-800 mb-3">How SmartKeeper Helps</h3>
          <div className="space-y-2 text-gray-700">
            <p>✓ <strong>24/7 Automated Monitoring:</strong> Continuous data collection without disturbing bees</p>
            <p>✓ <strong>Instant Alerts:</strong> SMS/Email notifications when parameters exceed safe ranges</p>
            <p>✓ <strong>Historical Analysis:</strong> Track trends over weeks, months, and years</p>
            <p>✓ <strong>Predictive Insights:</strong> AI-powered forecasts for honey yields and disease risks</p>
            <p>✓ <strong>Remote Access:</strong> Monitor from anywhere via web or mobile app</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// My Hives Section Components (New - Placeholder Content)
function OverviewContent({ sensorData, connected, alerts, history }) {
  const avgTemp = history.length > 0
    ? (history.reduce((a, b) => a + b.temperature, 0) / history.length).toFixed(1)
    : null;

  const avgHumidity = history.length > 0
    ? (history.reduce((a, b) => a + b.humidity, 0) / history.length).toFixed(1)
    : null;

  const hiveStatus = connected
    ? (alerts.length > 0 ? 'warning' : 'healthy')
    : 'offline';

  const statusConfig = {
    healthy: { label: '✅ Healthy', color: 'green' },
    warning: { label: '⚠️ Needs Attention', color: 'orange' },
    offline: { label: '⚫ Offline', color: 'gray' },
  };

  const status = statusConfig[hiveStatus];

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">Hive Overview</h2>

      {/* Connection Status Banner */}
      <div className={`rounded-lg p-6 border-l-4 ${
        connected ? 'bg-green-50 border-green-500' : 'bg-gray-50 border-gray-400'
      }`}>
        <div className="flex items-center space-x-4">
          <Layout className={`w-10 h-10 ${connected ? 'text-green-600' : 'text-gray-400'}`} />
          <div>
            <h3 className="text-xl font-bold text-gray-800">
              {connected ? '🟢 ESP32 Live & Streaming' : '⚫ ESP32 Not Connected'}
            </h3>
            <p className="text-gray-600 text-sm">
              {connected
                ? `Receiving live sensor data • ${history.length} readings collected`
                : 'Go to Live Monitor tab and connect your ESP32'}
            </p>
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-6 border-2 border-indigo-100 shadow-sm text-center">
          <p className="text-sm text-gray-500 mb-2">Total Hives</p>
          <p className="text-4xl font-bold text-indigo-600">1</p>
          <p className="text-xs text-gray-400 mt-1">ESP32 connected</p>
        </div>

        <div className={`bg-white rounded-lg p-6 border-2 shadow-sm text-center ${
          connected ? 'border-green-100' : 'border-gray-100'
        }`}>
          <p className="text-sm text-gray-500 mb-2">Active Hives</p>
          <p className={`text-4xl font-bold ${connected ? 'text-green-600' : 'text-gray-300'}`}>
            {connected ? '1' : '0'}
          </p>
          <p className="text-xs text-gray-400 mt-1">{connected ? 'Live monitoring' : 'None online'}</p>
        </div>

        <div className={`bg-white rounded-lg p-6 border-2 shadow-sm text-center ${
          alerts.length > 0 ? 'border-red-100' : 'border-gray-100'
        }`}>
          <p className="text-sm text-gray-500 mb-2">Active Alerts</p>
          <p className={`text-4xl font-bold ${alerts.length > 0 ? 'text-red-500' : 'text-gray-300'}`}>
            {alerts.length}
          </p>
          <p className="text-xs text-gray-400 mt-1">{alerts.length > 0 ? 'Needs attention' : 'All clear'}</p>
        </div>

        <div className="bg-white rounded-lg p-6 border-2 border-amber-100 shadow-sm text-center">
          <p className="text-sm text-gray-500 mb-2">Readings Today</p>
          <p className="text-4xl font-bold text-amber-600">{history.length}</p>
          <p className="text-xs text-gray-400 mt-1">Since connected</p>
        </div>
      </div>

      {/* Live Sensor Summary */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className={`bg-white rounded-lg p-6 border-2 shadow-sm ${
          connected ? 'border-orange-200' : 'border-dashed border-gray-200'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">🌡️ Temperature</h3>
            <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
              connected ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-400'
            }`}>
              {connected ? 'Live' : 'Offline'}
            </span>
          </div>
          <p className={`text-4xl font-bold mb-2 ${connected ? 'text-orange-600' : 'text-gray-300'}`}>
            {connected && sensorData.temperature != null ? `${sensorData.temperature}°C` : '--'}
          </p>
          <p className="text-sm text-gray-500">
            Session avg: <strong>{avgTemp ? `${avgTemp}°C` : '--'}</strong>
          </p>
          <div className="mt-3 text-xs text-gray-500">
            Safe range: 30°C – 37°C
          </div>
          {connected && sensorData.temperature && (
            <div className={`mt-3 p-2 rounded text-xs font-semibold text-center ${
              sensorData.temperature >= 30 && sensorData.temperature <= 37
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            }`}>
              {sensorData.temperature >= 30 && sensorData.temperature <= 37
                ? '✅ Within safe range'
                : '🚨 Out of safe range'}
            </div>
          )}
        </div>

        <div className={`bg-white rounded-lg p-6 border-2 shadow-sm ${
          connected ? 'border-blue-200' : 'border-dashed border-gray-200'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">💧 Humidity</h3>
            <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
              connected ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-400'
            }`}>
              {connected ? 'Live' : 'Offline'}
            </span>
          </div>
          <p className={`text-4xl font-bold mb-2 ${connected ? 'text-blue-600' : 'text-gray-300'}`}>
            {connected && sensorData.humidity != null ? `${sensorData.humidity}%` : '--'}
          </p>
          <p className="text-sm text-gray-500">
            Session avg: <strong>{avgHumidity ? `${avgHumidity}%` : '--'}</strong>
          </p>
          <div className="mt-3 text-xs text-gray-500">
            Safe range: 40% – 70%
          </div>
          {connected && sensorData.humidity && (
            <div className={`mt-3 p-2 rounded text-xs font-semibold text-center ${
              sensorData.humidity >= 40 && sensorData.humidity <= 70
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            }`}>
              {sensorData.humidity >= 40 && sensorData.humidity <= 70
                ? '✅ Within safe range'
                : '🚨 Out of safe range'}
            </div>
          )}
        </div>
      </div>

      {/* Hive Health Card */}
      <div className={`rounded-lg p-6 border-2 ${
        hiveStatus === 'healthy' ? 'bg-green-50 border-green-300' :
        hiveStatus === 'warning' ? 'bg-orange-50 border-orange-300' :
        'bg-gray-50 border-gray-200'
      }`}>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-1">🐝 Hive #1 — Overall Status</h3>
            <p className={`text-2xl font-bold text-${status.color}-600`}>{status.label}</p>
            <p className="text-sm text-gray-500 mt-1">
              {hiveStatus === 'healthy' && 'All sensors within safe ranges. Colony is doing well!'}
              {hiveStatus === 'warning' && `${alerts.length} alert(s) detected. Check the Alerts tab!`}
              {hiveStatus === 'offline' && 'Connect your ESP32 in the Live Monitor tab to begin.'}
            </p>
          </div>
          <div className={`text-6xl`}>
            {hiveStatus === 'healthy' ? '🟢' : hiveStatus === 'warning' ? '🟡' : '⚫'}
          </div>
        </div>
      </div>

      {/* Quick Navigation */}
      <div className="grid md:grid-cols-3 gap-4">
        {[
          { icon: Activity, label: 'Live Monitor', desc: 'View real-time sensor data', color: 'green', section: 'hives', tab: 'monitor' },
          { icon: BarChart3, label: 'Analytics', desc: 'View historical charts', color: 'purple', section: 'hives', tab: 'analytics' },
          { icon: Bell, label: 'Alerts', desc: `${alerts.length} active alert(s)`, color: 'red', section: 'hives', tab: 'alerts' },
        ].map(({ icon: Icon, label, desc, color }) => (
          <div key={label} className={`bg-white rounded-lg p-5 border border-${color}-100 shadow-sm hover:shadow-md transition cursor-pointer`}>
            <Icon className={`w-8 h-8 text-${color}-600 mb-3`} />
            <p className="font-bold text-gray-800">{label}</p>
            <p className="text-sm text-gray-500">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

  function MonitorContent({ sensorData, connected, error, connect }) {

  const hives = [
    { id: 1, isLive: true },   // Hive 1 = your real ESP32
    { id: 2, isLive: false },
    { id: 3, isLive: false },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">Live Hive Monitoring</h2>

      {/* Connection Banner */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border-l-4 border-green-500 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Activity className="w-10 h-10 text-green-600" />
          <div>
            <h3 className="text-xl font-bold text-gray-800">ESP32 Connection</h3>
            <p className="text-gray-600 text-sm">
              {connected ? "✅ Live data streaming from ESP32" : "Connect your ESP32 via USB to see live data"}
            </p>
          </div>
        </div>
        {!connected && (
          <button
            onClick={connect}
            className="px-5 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition shadow"
          >
            🔌 Connect ESP32
          </button>
        )}
        {connected && (
          <span className="px-4 py-2 bg-green-100 text-green-700 font-semibold rounded-lg">
            🟢 Connected
          </span>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-300 rounded-lg p-4 text-red-700 text-sm">
          ⚠️ {error}
        </div>
      )}

      {/* Hive Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {hives.map(({ id, isLive }) => (
          <div
            key={id}
            className={`bg-white rounded-lg p-6 border-2 ${
              isLive && connected ? "border-green-400 shadow-md" : "border-dashed border-gray-300"
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-700">Hive #{id}</h3>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  isLive && connected
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {isLive && connected ? "🟢 Live" : "Offline"}
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">🌡️ Temperature</span>
                <span className={`font-bold text-lg ${isLive && connected ? "text-orange-600" : "text-gray-300"}`}>
                  {isLive && connected ? `${sensorData.temperature ?? "--"}°C` : "-- °C"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">💧 Humidity</span>
                <span className={`font-bold text-lg ${isLive && connected ? "text-blue-600" : "text-gray-300"}`}>
                  {isLive && connected ? `${sensorData.humidity ?? "--"}%` : "-- %"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">⚖️ Weight</span>
                <span className="font-bold text-gray-300">-- kg</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">🔊 Sound</span>
                <span className="font-bold text-gray-300">-- dB</span>
              </div>
            </div>

            {/* Health indicator for live hive */}
            {isLive && connected && sensorData.temperature && (
              <div className={`mt-4 p-2 rounded-lg text-center text-xs font-semibold ${
                sensorData.temperature >= 32 && sensorData.temperature <= 35
                  ? "bg-green-100 text-green-700"
                  : "bg-orange-100 text-orange-700"
              }`}>
                {sensorData.temperature >= 32 && sensorData.temperature <= 35
                  ? "✅ Temperature Normal"
                  : "⚠️ Temperature Out of Range"}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function AnalyticsContent({ history }) {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">Analytics & Insights</h2>

      {history.length === 0 ? (
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-8 border-l-4 border-purple-500 text-center">
          <BarChart3 className="w-16 h-16 text-purple-300 mx-auto mb-3" />
          <h3 className="text-xl font-bold text-gray-500">No Data Yet</h3>
          <p className="text-gray-400 mt-1">Connect your ESP32 and data will appear here automatically</p>
        </div>
      ) : (
        <>
          {/* Temperature Chart */}
          <div className="bg-white rounded-lg p-6 border border-orange-200 shadow-sm">
            <h3 className="text-lg font-bold text-gray-800 mb-4">🌡️ Temperature Over Time (°C)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={history}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" tick={{ fontSize: 11 }} interval="preserveStartEnd" />
                <YAxis domain={['auto', 'auto']} />
                <Tooltip />
                <Line type="monotone" dataKey="temperature" stroke="#f97316" strokeWidth={2} dot={false} name="Temp °C" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Humidity Chart */}
          <div className="bg-white rounded-lg p-6 border border-blue-200 shadow-sm">
            <h3 className="text-lg font-bold text-gray-800 mb-4">💧 Humidity Over Time (%)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={history}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" tick={{ fontSize: 11 }} interval="preserveStartEnd" />
                <YAxis domain={['auto', 'auto']} />
                <Tooltip />
                <Line type="monotone" dataKey="humidity" stroke="#3b82f6" strokeWidth={2} dot={false} name="Humidity %" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Combined Chart */}
          <div className="bg-white rounded-lg p-6 border border-purple-200 shadow-sm">
            <h3 className="text-lg font-bold text-gray-800 mb-4">📊 Combined View</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={history}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" tick={{ fontSize: 11 }} interval="preserveStartEnd" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="temperature" stroke="#f97316" strokeWidth={2} dot={false} name="Temp °C" />
                <Line type="monotone" dataKey="humidity" stroke="#3b82f6" strokeWidth={2} dot={false} name="Humidity %" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Summary Stats */}
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { label: "Avg Temp", value: `${(history.reduce((a,b) => a + b.temperature, 0) / history.length).toFixed(1)}°C`, color: "orange" },
              { label: "Max Temp", value: `${Math.max(...history.map(h => h.temperature)).toFixed(1)}°C`, color: "red" },
              { label: "Avg Humidity", value: `${(history.reduce((a,b) => a + b.humidity, 0) / history.length).toFixed(1)}%`, color: "blue" },
              { label: "Readings", value: history.length, color: "purple" },
            ].map((stat, i) => (
              <div key={i} className="bg-white rounded-lg p-5 border border-gray-200 text-center shadow-sm">
                <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                <p className={`text-2xl font-bold text-${stat.color}-600`}>{stat.value}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function AlertsContent({ alerts, dismissAlert, connected }) {
  const activeAlerts = alerts.filter(a => a.severity === 'high');
  const warnings = alerts.filter(a => a.severity === 'medium');

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-4">Alerts & Notifications</h2>

      {/* Status Banner */}
      <div className={`rounded-lg p-6 border-l-4 flex items-center justify-between ${
        activeAlerts.length > 0 ? 'bg-red-50 border-red-500' : 'bg-green-50 border-green-500'
      }`}>
        <div className="flex items-center space-x-4">
          <Bell className={`w-10 h-10 ${activeAlerts.length > 0 ? 'text-red-600' : 'text-green-600'}`} />
          <div>
            <h3 className="text-xl font-bold text-gray-800">
              {activeAlerts.length > 0 ? `${activeAlerts.length} Critical Alert(s)` : '✅ All Systems Normal'}
            </h3>
            <p className="text-gray-600 text-sm">
              {connected ? 'Monitoring live — alerts trigger automatically' : 'Connect ESP32 to enable live alerts'}
            </p>
          </div>
        </div>
        {alerts.length > 0 && (
          <button
            onClick={() => alerts.forEach(a => dismissAlert(a.id))}
            className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm hover:bg-gray-200 transition"
          >
            Clear All
          </button>
        )}
      </div>

      {/* No alerts state */}
      {alerts.length === 0 && (
        <div className="bg-white rounded-lg p-10 border-2 border-dashed border-gray-200 text-center">
          <Bell className="w-16 h-16 text-gray-200 mx-auto mb-3" />
          <p className="text-gray-400 font-semibold text-lg">No Alerts</p>
          <p className="text-gray-400 text-sm mt-1">
            {connected ? 'Hive conditions are within safe ranges 🐝' : 'Connect your ESP32 to start monitoring'}
          </p>
        </div>
      )}

      {/* Critical Alerts */}
      {activeAlerts.length > 0 && (
        <div>
          <h3 className="font-bold text-red-700 mb-3 text-lg">🚨 Critical</h3>
          <div className="space-y-3">
            {activeAlerts.map(alert => (
              <div key={alert.id} className="bg-red-50 border border-red-300 rounded-lg p-5 flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">{alert.icon}</span>
                  <div>
                    <p className="font-bold text-gray-800">{alert.title}</p>
                    <p className="text-sm text-gray-600 mt-1">{alert.message}</p>
                    <p className="text-xs text-gray-400 mt-1">🕐 {alert.time} • Hive #1</p>
                  </div>
                </div>
                <button
                  onClick={() => dismissAlert(alert.id)}
                  className="px-3 py-1 bg-red-100 text-red-600 rounded-lg text-xs hover:bg-red-200 transition ml-4 shrink-0"
                >
                  Dismiss
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Warnings */}
      {warnings.length > 0 && (
        <div>
          <h3 className="font-bold text-orange-700 mb-3 text-lg">⚠️ Warnings</h3>
          <div className="space-y-3">
            {warnings.map(alert => (
              <div key={alert.id} className="bg-orange-50 border border-orange-300 rounded-lg p-5 flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">{alert.icon}</span>
                  <div>
                    <p className="font-bold text-gray-800">{alert.title}</p>
                    <p className="text-sm text-gray-600 mt-1">{alert.message}</p>
                    <p className="text-xs text-gray-400 mt-1">🕐 {alert.time} • Hive #1</p>
                  </div>
                </div>
                <button
                  onClick={() => dismissAlert(alert.id)}
                  className="px-3 py-1 bg-orange-100 text-orange-600 rounded-lg text-xs hover:bg-orange-200 transition ml-4 shrink-0"
                >
                  Dismiss
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Threshold Reference */}
      <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
        <h3 className="font-bold text-gray-800 mb-4">⚙️ Alert Thresholds</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded p-4">
            <p className="font-semibold text-gray-800 mb-1">🌡️ Temperature</p>
            <p className="text-sm text-gray-600">Safe range: <strong>30°C – 37°C</strong></p>
          </div>
          <div className="bg-white rounded p-4">
            <p className="font-semibold text-gray-800 mb-1">💧 Humidity</p>
            <p className="text-sm text-gray-600">Safe range: <strong>40% – 70%</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
}