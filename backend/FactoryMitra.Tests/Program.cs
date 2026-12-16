using FactoryMitra.Core;

var passed = 0;
void Check(bool ok, string description)
{
    if (!ok) throw new Exception("FAIL " + description);
    Console.WriteLine("PASS " + description);
    passed++;
}
var factory = new MockFactory();
var initial = factory.Read("americas");
Check(initial.Assets.Count == 6 && initial.Orders.Count == 7, "deterministic seed");
Check(initial.Kpis.DuePm == 2, "PM due based on equipment hours");
Check(initial.Kpis.LowStockParts == 2, "min stock rule");
Check(MaintenanceRules.SuggestedReorder(initial.Parts[0]) == 10, "reorder to max");
Check(initial.Kpis.MttrHours == 3, "MTTR: (2+3+4) / 3 hours");
Check(initial.Kpis.MtbfHours == 8193.8, "MTBF: cohort run hours / corrective orders");
Check(initial.Kpis.EstimatedDowntimeCost == 23200m, "downtime duration times asset hourly rate");
Check(initial.Kpis.EstimatedDowntimeCost > 0, "downtime costs estimated from history");
Check(!factory.Create("americas",new("INVALID","Broken","Corrective",Priority.High,"")).Ok,"reject unknown asset");
Check(factory.Create("americas",new("CNC-101","Check lubrication","Preventive",Priority.Medium,"T. Singh")).Ok,"create work order");
Check(!factory.Update("americas","WO-108",new("complete",null,"",20,65,0,true)).Ok,"reject skipped workflow state");
Check(factory.Update("americas","WO-108",new("start",null,"",0,65,0,false)).Ok,"start assigned order");
Check(!factory.Update("americas","WO-108",new("complete",null,"",45,65,0,false)).Ok,"safety review required");
Check(factory.Consume("americas","SP-012",new(2,"WO-108")).Ok,"parts issue recorded");
Check(!factory.Consume("americas","SP-012",new(999,"WO-108")).Ok,"no negative inventory");
Check(factory.Update("americas","WO-108",new("complete",null,"work complete",45,65,0,true)).Ok,"complete order");
Check(factory.Read("americas").History.Count == 4,"completion adds service history");
Check(factory.Read("americas").Orders.First(x=>x.Id=="WO-108").PartsCost == 104,"issued parts remain in order cost");
Check(factory.Read("americas").Assets.First(x=>x.Id=="CNC-101").LastPmHours == 4210,"completed PM resets meter");
Check(factory.Read("emea").Orders.Count == 7,"tenant demonstration isolation");
Check(factory.Tick("americas").SampledAt > initial.SampledAt,"tick advances deterministic mock time");
Check(factory.Reset("americas").Orders.Count == 7,"reset restores seed");
Console.WriteLine($"ALL {passed} TESTS PASSED");
