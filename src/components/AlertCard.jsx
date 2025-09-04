import { cardTokens } from '../tokens/cardTokens';

const AlertCard = ({ 
  title = "Alerts",
  showSeeAll = true,
  alerts = [],
  gradientColors,
  className = "" 
}) => {
  return (
    <div 
      className={`relative text-white overflow-hidden ${className}`}
      style={{
        height: cardTokens.dimensions.height,
        width: cardTokens.dimensions.width,
        borderRadius: cardTokens.dimensions.borderRadius,
        padding: cardTokens.dimensions.padding,
        background: gradientColors 
          ? `linear-gradient(135deg, ${gradientColors.from} 0%, ${gradientColors.to} 100%)`
          : `linear-gradient(135deg, ${cardTokens.colors.gradients.alert.from} 0%, ${cardTokens.colors.gradients.alert.to} 100%)`,
      }}
    >
      <div style={{ position: 'relative', zIndex: cardTokens.zIndex.content }}>
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <h3 style={{
            fontSize: "20px",
            fontWeight: "600",
            color: cardTokens.colors.text.primary,
          }}>
            {title}
          </h3>
          {showSeeAll && (
            <span style={{
              fontSize: cardTokens.typography.label.fontSize,
              opacity: "0.75",
              color: cardTokens.colors.text.secondary,
            }}>
              See all →
            </span>
          )}
        </div>

        {/* Alerts List */}
        <div className="space-y-2">
          {alerts.map((alert, index) => (
            <div key={index} className="bg-white/10 rounded-lg p-2.5">
              <div className="flex items-start gap-2.5">
                {/* Icon */}
                <div className="flex items-center justify-center flex-shrink-0">
                  <alert.icon 
                    className="w-6 h-6" 
                    style={{ color: alert.iconColor }}
                  />
                </div>
                
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 style={{
                      fontSize: "13px", // slightly larger than text-xs
                      fontWeight: "500",
                      color: cardTokens.colors.text.primary,
                      marginBottom: "1px",
                    }}>
                      {alert.title}
                    </h4>
                    <span style={{
                      fontSize: "11px", // smaller timestamp
                      opacity: "0.75",
                      color: cardTokens.colors.text.secondary,
                      flexShrink: 0,
                      marginLeft: cardTokens.spacing.sm,
                    }}>
                      {alert.time}
                    </span>
                  </div>
                  
                  {/* 2-line description with full opacity */}
                  {alert.description && (
                    <p style={{
                      fontSize: "11px", // text-xs
                      opacity: "1", // 100% opacity
                      color: cardTokens.colors.text.primary,
                      overflow: "hidden",
                      display: "-webkit-box",
                      WebkitLineClamp: "2",
                      WebkitBoxOrient: "vertical",
                      lineHeight: "1.3",
                      marginBottom: "0",
                    }}>
                      {alert.subtitle ? `${alert.description} ${alert.subtitle}` : alert.description}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AlertCard;