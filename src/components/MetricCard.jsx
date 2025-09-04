import { cardTokens, getBorderGradient, getCircularBorderGradient } from '../tokens/cardTokens';

const MetricCard = ({ 
  icon: Icon, 
  mainValue, 
  label, 
  secondaryValue, 
  accentColor, 
  chartPath,
  showDropdown = false 
}) => {
  return (
    <div
      className="text-white relative overflow-hidden"
      style={{
        width: cardTokens.dimensions.width,
        borderRadius: cardTokens.dimensions.borderRadius,
        padding: cardTokens.dimensions.padding,
        backgroundColor: cardTokens.base.backgroundColor,
        boxShadow: cardTokens.base.boxShadow,
      }}
    >
      {/* Gradient border */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          borderRadius: cardTokens.dimensions.borderRadius,
          ...getBorderGradient(),
        }}
      />
      
      {/* Content */}
      <div style={{ position: 'relative', zIndex: cardTokens.zIndex.content }}>
        {/* Main value row */}
        {Icon ? (
          <div className="flex items-center gap-3 mb-2">
            <div className="relative">
              {/* Circular border with gradient */}
              <div 
                className="w-8 h-8 rounded-full"
                style={getCircularBorderGradient()}
              >
                {/* Inner circle with background color */}
                <div 
                  className="w-full h-full rounded-full flex items-center justify-center"
                  style={{
                    backgroundColor: "rgba(94, 133, 227, 0.23)",
                    margin: cardTokens.border.thickness,
                    width: `calc(100% - ${parseInt(cardTokens.border.thickness) * 2}px)`,
                    height: `calc(100% - ${parseInt(cardTokens.border.thickness) * 2}px)`,
                  }}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>
            </div>
            <span style={cardTokens.typography.mainValue}>{mainValue}</span>
          </div>
        ) : (
          <div className="flex items-center justify-between mb-2">
            <span style={cardTokens.typography.mainValue}>{mainValue}</span>
            {showDropdown && (
              <div 
                className="rounded-full"
                style={{
                  backgroundColor: cardTokens.colors.accents.darkBlue,
                  padding: cardTokens.typography.dropdown.padding,
                  fontSize: cardTokens.typography.dropdown.fontSize,
                }}
              >
                USD ▼
              </div>
            )}
          </div>
        )}
        
        {/* Label */}
        <p style={cardTokens.typography.label}>{label}</p>
        
        {/* Secondary metric */}
        <div className="flex items-center gap-2 mb-2">
          <div 
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: accentColor }}
          />
          <span style={cardTokens.typography.secondary}>{secondaryValue}</span>
        </div>
      </div>
      
      {/* Chart */}
      {chartPath && (
        <div 
          className="absolute bottom-0 right-0"
          style={{ 
            width: cardTokens.chart.width,
            height: cardTokens.chart.height,
            zIndex: cardTokens.zIndex.chart 
          }}
        >
          <svg 
            className="w-full h-full" 
            viewBox={cardTokens.chart.viewBox}
          >
            <path
              d={chartPath}
              stroke={accentColor}
              strokeWidth={cardTokens.chart.strokeWidth}
              fill="none"
            />
          </svg>
        </div>
      )}
      
      {/* Special elements for specific cards */}
      {Icon && !chartPath && (
        <div 
          className="absolute bottom-4 right-4 w-16 h-8 rounded"
          style={{ 
            backgroundColor: cardTokens.colors.accents.blue,
            zIndex: cardTokens.zIndex.special 
          }}
        />
      )}
    </div>
  );
};

export default MetricCard;