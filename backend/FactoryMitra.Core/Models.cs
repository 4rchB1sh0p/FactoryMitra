namespace FactoryMitra.Core;

public enum AssetState { Running, Warning, Down, PlannedStop }
public enum OrderState { Open, Assigned, InProgress, Completed }
public enum Priority { Low, Medium, High, Critical }

public record Asset(string Id, string Name, string Type, string Plant, string Cell,
    AssetState State, int RunHours, int PmEveryHours, int LastPmHours, decimal CostPerDowntimeHour,
    double VibrationMmS, double TemperatureC);
public record WorkOrder(string Id, string AssetId, string Title, string Type, Priority Priority,
    OrderState State, string Assignee, DateTimeOffset CreatedAt, DateTimeOffset? StartedAt,
    DateTimeOffset? CompletedAt, int LaborMinutes, decimal LaborRatePerHour, decimal PartsCost,
    string Note, bool SafetyReviewed);
public record Part(string Id, string Name, int OnHand, int Min, int Max, decimal UnitCost, string VendorId);
public record Vendor(string Id, string Name, int TypicalLeadDays, double OnTimePercent, string Contact, string Agreement);
public record MaintenanceEvent(string Id, string AssetId, string OrderId, string Action,
    DateTimeOffset At, int DowntimeMinutes, decimal Cost);
public record Notification(string Id, string Level, string Message, string AssetId);
public record Kpis(int AssetCount, int Running, int OpenOrders, int DuePm,
    int LowStockParts, double? MtbfHours, double? MttrHours, decimal EstimatedDowntimeCost,
    decimal RecordedMaintenanceCost);
public record Snapshot(string Tenant, string Plant, string Mode, DateTimeOffset SampledAt,
    List<Asset> Assets, List<WorkOrder> Orders, List<Part> Parts, List<Vendor> Vendors,
    List<MaintenanceEvent> History, List<Notification> Notifications, Kpis Kpis);
public record NewOrder(string AssetId, string Title, string Type, Priority Priority, string Assignee);
public record OrderChange(string Action, string? Assignee, string? Note, int LaborMinutes,
    decimal LaborRatePerHour, decimal PartsCost, bool SafetyReviewed);
public record PartConsumption(int Quantity, string OrderId);
public record CommandResult(bool Ok, string Message);
