import "./global.css"
import React, { useState, useEffect } from 'react';
import { Search, Package, Pickaxe, Sword, Apple, Gem, Shield, Box } from 'lucide-react';

export default function MinecraftBrowser() {
  const [items, setItems] = useState([]);
  const [blocks, setBlocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('items');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      const itemsResponse = await fetch('https://minecraft-api.vercel.app/api/items');
      const itemsData = await itemsResponse.json();
      setItems(itemsData.slice(0, 50));
      
      const blocksResponse = await fetch('https://minecraft-api.vercel.app/api/blocks');
      const blocksData = await blocksResponse.json();
      setBlocks(blocksData.slice(0, 50));
      
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredBlocks = blocks.filter(block =>
    block.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCategoryIcon = (item) => {
    const name = item.name.toLowerCase();
    if (name.includes('sword') || name.includes('axe')) return <Sword style={{ width: '20px', height: '20px' }} />;
    if (name.includes('pickaxe') || name.includes('shovel')) return <Pickaxe style={{ width: '20px', height: '20px' }} />;
    if (name.includes('food') || name.includes('apple') || name.includes('bread')) return <Apple style={{ width: '20px', height: '20px' }} />;
    if (name.includes('diamond') || name.includes('emerald')) return <Gem style={{ width: '20px', height: '20px' }} />;
    if (name.includes('armor') || name.includes('helmet')) return <Shield style={{ width: '20px', height: '20px' }} />;
    return <Package style={{ width: '20px', height: '20px' }} />;
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(to bottom, #14532d, #166534, #292524)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            display: 'inline-block',
            width: '64px',
            height: '64px',
            border: '4px solid #4ade80',
            borderTop: '4px solid transparent',
            borderRadius: '8px',
            animation: 'spin 1s linear infinite',
            marginBottom: '16px'
          }}></div>
          <p style={{
            color: '#4ade80',
            fontSize: '20px',
            fontWeight: 'bold',
            fontFamily: 'monospace'
          }}>
            LOADING MINECRAFT...
          </p>
        </div>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom, #14532d, #166534, #292524)'
    }}>
      {/* Header */}
      <div style={{
        backgroundColor: '#292524',
        borderBottom: '4px solid #0c0a09',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '24px 16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '64px',
              height: '64px',
              background: 'linear-gradient(to bottom right, #16a34a, #166534)',
              border: '4px solid #0c0a09',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Box style={{ width: '40px', height: '40px', color: '#d6d3d1' }} />
            </div>
            <div>
              <h1 style={{
                fontSize: '36px',
                fontWeight: '900',
                color: '#4ade80',
                fontFamily: 'monospace',
                textShadow: '3px 3px 0 #1a1a1a'
              }}>
                MINECRAFT
              </h1>
              <p style={{
                color: '#d6d3d1',
                fontSize: '18px',
                fontWeight: 'bold',
                fontFamily: 'monospace'
              }}>
                Item & Block Database
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '24px 16px' }}>
        <div style={{ position: 'relative' }}>
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#0c0a09',
            border: '4px solid #0c0a09'
          }}></div>
          <div style={{
            position: 'relative',
            backgroundColor: '#292524',
            border: '2px solid #57534e'
          }}>
            <Search style={{
              position: 'absolute',
              left: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#78716c',
              width: '24px',
              height: '24px'
            }} />
            <input
              type="text"
              placeholder="Search items and blocks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                paddingLeft: '56px',
                paddingRight: '16px',
                paddingTop: '16px',
                paddingBottom: '16px',
                backgroundColor: 'transparent',
                color: 'white',
                fontSize: '18px',
                fontFamily: 'monospace',
                border: 'none',
                outline: 'none'
              }}
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 16px' }}>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
          {[
            { id: 'items', label: 'ITEMS', icon: <Package style={{ width: '20px', height: '20px' }} /> },
            { id: 'blocks', label: 'BLOCKS', icon: <Box style={{ width: '20px', height: '20px' }} /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 24px',
                fontWeight: 'bold',
                fontSize: '18px',
                fontFamily: 'monospace',
                border: '4px solid',
                borderColor: activeTab === tab.id ? '#14532d' : '#0c0a09',
                backgroundColor: activeTab === tab.id ? '#15803d' : '#44403c',
                color: activeTab === tab.id ? 'white' : '#d6d3d1',
                cursor: 'pointer',
                transition: 'all 0.3s',
                boxShadow: activeTab === tab.id ? 'none' : '0 4px 0 #1a1a1a',
                transform: activeTab === tab.id ? 'translateY(4px)' : 'none'
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content Grid */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 16px 48px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '16px'
        }}>
          {activeTab === 'items' && filteredItems.map((item) => (
            <div
              key={item.namespacedId}
              onClick={() => setSelectedItem(item)}
              style={{
                backgroundColor: '#292524',
                border: '4px solid #0c0a09',
                boxShadow: '0 4px 0 #1a1a1a',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = '#15803d'}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = '#0c0a09'}
            >
              <div style={{
                position: 'relative',
                backgroundColor: '#44403c',
                height: '160px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderBottom: '4px solid #0c0a09',
                overflow: 'hidden'
              }}>
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      maxWidth: '100%',
                      maxHeight: '100%',
                      imageRendering: 'pixelated',
                      transition: 'transform 0.3s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  />
                ) : (
                  <div style={{
                    width: '96px',
                    height: '96px',
                    backgroundColor: '#57534e',
                    border: '4px solid #0c0a09',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {getCategoryIcon(item)}
                  </div>
                )}
                {item.renewable && (
                  <div style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    backgroundColor: '#16a34a',
                    border: '2px solid #14532d',
                    color: 'white',
                    fontSize: '10px',
                    padding: '4px 8px',
                    fontWeight: 'bold',
                    fontFamily: 'monospace'
                  }}>
                    RENEWABLE
                  </div>
                )}
              </div>
              <div style={{ padding: '16px', backgroundColor: '#292524' }}>
                <h3 style={{
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '14px',
                  marginBottom: '4px',
                  fontFamily: 'monospace'
                }}>
                  {item.name}
                </h3>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#78716c',
                  fontSize: '12px',
                  fontFamily: 'monospace'
                }}>
                  <span style={{
                    backgroundColor: '#0c0a09',
                    padding: '4px 8px',
                    border: '2px solid #44403c'
                  }}>
                    x{item.stackSize}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {activeTab === 'blocks' && filteredBlocks.map((block) => (
            <div
              key={block.namespacedId}
              onClick={() => setSelectedItem(block)}
              style={{
                backgroundColor: '#292524',
                border: '4px solid #0c0a09',
                boxShadow: '0 4px 0 #1a1a1a',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = '#15803d'}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = '#0c0a09'}
            >
              <div style={{
                position: 'relative',
                backgroundColor: '#44403c',
                height: '160px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderBottom: '4px solid #0c0a09',
                overflow: 'hidden'
              }}>
                {block.image ? (
                  <img
                    src={block.image}
                    alt={block.name}
                    style={{
                      maxWidth: '100%',
                      maxHeight: '100%',
                      imageRendering: 'pixelated',
                      transition: 'transform 0.3s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  />
                ) : (
                  <div style={{
                    width: '96px',
                    height: '96px',
                    backgroundColor: '#57534e',
                    border: '4px solid #0c0a09',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Box style={{ width: '48px', height: '48px', color: '#78716c' }} />
                  </div>
                )}
                {block.transparent && (
                  <div style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    backgroundColor: '#2563eb',
                    border: '2px solid #1e40af',
                    color: 'white',
                    fontSize: '10px',
                    padding: '4px 8px',
                    fontWeight: 'bold',
                    fontFamily: 'monospace'
                  }}>
                    TRANSPARENT
                  </div>
                )}
              </div>
              <div style={{ padding: '16px', backgroundColor: '#292524' }}>
                <h3 style={{
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '14px',
                  marginBottom: '4px',
                  fontFamily: 'monospace'
                }}>
                  {block.name}
                </h3>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#78716c',
                  fontSize: '12px',
                  fontFamily: 'monospace'
                }}>
                  <span style={{
                    backgroundColor: '#0c0a09',
                    padding: '4px 8px',
                    border: '2px solid #44403c'
                  }}>
                    x{block.stackSize}
                  </span>
                  {block.hardness !== undefined && (
                    <span style={{
                      backgroundColor: '#0c0a09',
                      padding: '4px 8px',
                      border: '2px solid #44403c'
                    }}>
                      ⛏ {block.hardness}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {((activeTab === 'items' && filteredItems.length === 0) ||
          (activeTab === 'blocks' && filteredBlocks.length === 0)) && (
          <div style={{ textAlign: 'center', paddingTop: '48px', paddingBottom: '48px' }}>
            <div style={{
              display: 'inline-block',
              backgroundColor: '#292524',
              border: '4px solid #0c0a09',
              padding: '32px'
            }}>
              <p style={{
                color: '#78716c',
                fontSize: '20px',
                fontWeight: 'bold',
                fontFamily: 'monospace'
              }}>
                NO {activeTab.toUpperCase()} FOUND
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedItem && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            zIndex: 50
          }}
          onClick={() => setSelectedItem(null)}
        >
          <div
            style={{
              backgroundColor: '#292524',
              border: '8px solid #0c0a09',
              maxWidth: '672px',
              width: '100%',
              boxShadow: '0 8px 0 #1a1a1a'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{
              backgroundColor: '#0c0a09',
              borderBottom: '4px solid #0c0a09',
              padding: '16px'
            }}>
              <h2 style={{
                fontSize: '24px',
                fontWeight: '900',
                color: '#4ade80',
                fontFamily: 'monospace',
                textShadow: '2px 2px 0 #1a1a1a'
              }}>
                {selectedItem.name}
              </h2>
            </div>
            
            <div style={{ padding: '24px' }}>
              <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
                <div style={{ flexShrink: 0 }}>
                  {selectedItem.image ? (
                    <img
                      src={selectedItem.image}
                      alt={selectedItem.name}
                      style={{
                        width: '128px',
                        height: '128px',
                        imageRendering: 'pixelated',
                        backgroundColor: '#44403c',
                        border: '4px solid #0c0a09',
                        padding: '8px'
                      }}
                    />
                  ) : (
                    <div style={{
                      width: '128px',
                      height: '128px',
                      backgroundColor: '#44403c',
                      border: '4px solid #0c0a09',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Box style={{ width: '64px', height: '64px', color: '#78716c' }} />
                    </div>
                  )}
                </div>
                
                <div style={{ flex: 1 }}>
                  {selectedItem.description && (
                    <p style={{
                      color: '#d6d3d1',
                      marginBottom: '16px',
                      fontFamily: 'monospace'
                    }}>
                      {selectedItem.description}
                    </p>
                  )}
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{
                        color: '#78716c',
                        fontWeight: 'bold',
                        fontFamily: 'monospace'
                      }}>ID:</span>
                      <span style={{
                        backgroundColor: '#0c0a09',
                        color: '#4ade80',
                        padding: '4px 12px',
                        border: '2px solid #44403c',
                        fontFamily: 'monospace',
                        fontSize: '14px'
                      }}>
                        {selectedItem.namespacedId}
                      </span>
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{
                        color: '#78716c',
                        fontWeight: 'bold',
                        fontFamily: 'monospace'
                      }}>STACK:</span>
                      <span style={{
                        backgroundColor: '#0c0a09',
                        color: 'white',
                        padding: '4px 12px',
                        border: '2px solid #44403c',
                        fontFamily: 'monospace'
                      }}>
                        x{selectedItem.stackSize}
                      </span>
                    </div>
                    
                    {selectedItem.renewable !== undefined && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{
                          color: '#78716c',
                          fontWeight: 'bold',
                          fontFamily: 'monospace'
                        }}>RENEWABLE:</span>
                        <span style={{
                          padding: '4px 12px',
                          border: '2px solid',
                          borderColor: selectedItem.renewable ? '#14532d' : '#7f1d1d',
                          backgroundColor: selectedItem.renewable ? '#16a34a' : '#dc2626',
                          color: 'white',
                          fontWeight: 'bold',
                          fontFamily: 'monospace'
                        }}>
                          {selectedItem.renewable ? 'YES' : 'NO'}
                        </span>
                      </div>
                    )}
                    
                    {selectedItem.hardness !== undefined && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{
                          color: '#78716c',
                          fontWeight: 'bold',
                          fontFamily: 'monospace'
                        }}>HARDNESS:</span>
                        <span style={{
                          backgroundColor: '#0c0a09',
                          color: 'white',
                          padding: '4px 12px',
                          border: '2px solid #44403c',
                          fontFamily: 'monospace'
                        }}>
                          {selectedItem.hardness}
                        </span>
                      </div>
                    )}
                    
                    {selectedItem.transparent !== undefined && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{
                          color: '#78716c',
                          fontWeight: 'bold',
                          fontFamily: 'monospace'
                        }}>TRANSPARENT:</span>
                        <span style={{
                          padding: '4px 12px',
                          border: '2px solid',
                          borderColor: selectedItem.transparent ? '#1e40af' : '#44403c',
                          backgroundColor: selectedItem.transparent ? '#2563eb' : '#57534e',
                          color: 'white',
                          fontWeight: 'bold',
                          fontFamily: 'monospace'
                        }}>
                          {selectedItem.transparent ? 'YES' : 'NO'}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => setSelectedItem(null)}
                style={{
                  width: '100%',
                  backgroundColor: '#15803d',
                  border: '4px solid #14532d',
                  color: 'white',
                  fontWeight: '900',
                  padding: '12px',
                  fontFamily: 'monospace',
                  boxShadow: '0 4px 0 #14532d',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#16a34a';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#15803d';
                }}
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}