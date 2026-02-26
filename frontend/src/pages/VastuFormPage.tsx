import { useState } from 'react';
import { useRouter } from '@tanstack/react-router';
import { Compass, ChevronRight, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useEvaluateVastu } from '@/hooks/useQueries';
import type { VastuInput } from '../backend';

const DIRECTIONS = ['North', 'East', 'South', 'West'];
const DIRECTIONS_EXTENDED = ['North', 'East', 'South', 'West', 'North-East', 'North-West', 'South-East', 'South-West'];

interface FormField {
  id: keyof VastuInput;
  label: string;
  description: string;
  options: string[];
  icon: string;
}

const formFields: FormField[] = [
  {
    id: 'mainEntrance',
    label: 'Main Entrance Direction',
    description: 'The direction your main door faces',
    options: DIRECTIONS,
    icon: '🚪',
  },
  {
    id: 'kitchen',
    label: 'Kitchen Direction',
    description: 'The direction where your kitchen is located',
    options: DIRECTIONS_EXTENDED,
    icon: '🍳',
  },
  {
    id: 'masterBedroom',
    label: 'Master Bedroom Direction',
    description: 'The direction where the master bedroom is located',
    options: DIRECTIONS_EXTENDED,
    icon: '🛏️',
  },
  {
    id: 'livingRoom',
    label: 'Living Room Direction',
    description: 'The direction where the living room is located',
    options: DIRECTIONS_EXTENDED,
    icon: '🛋️',
  },
  {
    id: 'poojaRoom',
    label: 'Pooja Room Direction',
    description: 'The direction where the prayer/pooja room is located',
    options: DIRECTIONS_EXTENDED,
    icon: '🪔',
  },
  {
    id: 'toilet',
    label: 'Bathroom / Toilet Direction',
    description: 'The direction where the main bathroom/toilet is located',
    options: DIRECTIONS_EXTENDED,
    icon: '🚿',
  },
  {
    id: 'balcony',
    label: 'Balcony Direction',
    description: 'The direction where the main balcony faces',
    options: DIRECTIONS,
    icon: '🏠',
  },
  {
    id: 'staircase',
    label: 'Staircase Direction',
    description: 'The direction where the staircase is located',
    options: DIRECTIONS_EXTENDED,
    icon: '🪜',
  },
  {
    id: 'openArea',
    label: 'Open Area / North-East Corner',
    description: 'The status of the North-East corner or main open area',
    options: DIRECTIONS_EXTENDED,
    icon: '🌿',
  },
];

const propertyTypes = ['Residential', 'Commercial'];
const plotShapes = ['Square', 'Rectangular', 'Irregular'];

export default function VastuFormPage() {
  const router = useRouter();
  const { mutateAsync: evaluateVastu, isPending } = useEvaluateVastu();

  const [propertyType, setPropertyType] = useState('');
  const [plotShape, setPlotShape] = useState('');
  const [formValues, setFormValues] = useState<Partial<VastuInput>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleFieldChange = (fieldId: keyof VastuInput, value: string) => {
    setFormValues((prev) => ({ ...prev, [fieldId]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[fieldId];
      return next;
    });
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!propertyType) newErrors.propertyType = 'Please select a property type';
    if (!plotShape) newErrors.plotShape = 'Please select a plot shape';

    formFields.forEach((field) => {
      if (!formValues[field.id]) {
        newErrors[field.id] = 'This field is required';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const input: VastuInput = {
      mainEntrance: formValues.mainEntrance!,
      kitchen: formValues.kitchen!,
      masterBedroom: formValues.masterBedroom!,
      livingRoom: formValues.livingRoom!,
      poojaRoom: formValues.poojaRoom!,
      toilet: formValues.toilet!,
      balcony: formValues.balcony!,
      staircase: formValues.staircase!,
      openArea: formValues.openArea!,
    };

    try {
      await evaluateVastu(input);
      router.navigate({ to: '/result' });
    } catch (err) {
      console.error('Evaluation failed:', err);
    }
  };

  const completedFields = formFields.filter((f) => formValues[f.id]).length;
  const totalFields = formFields.length + 2; // +2 for propertyType and plotShape
  const completedTotal = completedFields + (propertyType ? 1 : 0) + (plotShape ? 1 : 0);
  const progress = Math.round((completedTotal / totalFields) * 100);

  return (
    <div className="min-h-screen bg-background mandala-bg py-10">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Header */}
        <div className="text-center mb-10 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
            <Compass className="w-4 h-4" />
            <span>Vastu Analysis Form</span>
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-3">
            Enter Your Property Details
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Fill in all 11 fields below to get your comprehensive Vastu compliance score.
          </p>

          {/* Progress Bar */}
          <div className="mt-6 max-w-sm mx-auto">
            <div className="flex justify-between text-xs text-muted-foreground mb-2">
              <span>{completedTotal} of {totalFields} fields completed</span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full gold-gradient rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {/* Property Info Card */}
          <Card className="mb-6 border-border card-glow animate-scale-in">
            <CardHeader className="pb-4">
              <CardTitle className="font-serif text-xl flex items-center gap-2">
                <span className="text-2xl">🏗️</span>
                Property Information
              </CardTitle>
              <CardDescription>Basic details about your property</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Property Type */}
              <div className="space-y-2">
                <Label htmlFor="propertyType" className="font-medium text-foreground">
                  Property Type <span className="text-destructive">*</span>
                </Label>
                <Select value={propertyType} onValueChange={(v) => {
                  setPropertyType(v);
                  setErrors((prev) => { const n = { ...prev }; delete n.propertyType; return n; });
                }}>
                  <SelectTrigger
                    id="propertyType"
                    className={errors.propertyType ? 'border-destructive' : ''}
                  >
                    <SelectValue placeholder="Select property type" />
                  </SelectTrigger>
                  <SelectContent>
                    {propertyTypes.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.propertyType && (
                  <p className="text-destructive text-xs">{errors.propertyType}</p>
                )}
              </div>

              {/* Plot Shape */}
              <div className="space-y-2">
                <Label htmlFor="plotShape" className="font-medium text-foreground">
                  Plot Shape <span className="text-destructive">*</span>
                </Label>
                <Select value={plotShape} onValueChange={(v) => {
                  setPlotShape(v);
                  setErrors((prev) => { const n = { ...prev }; delete n.plotShape; return n; });
                }}>
                  <SelectTrigger
                    id="plotShape"
                    className={errors.plotShape ? 'border-destructive' : ''}
                  >
                    <SelectValue placeholder="Select plot shape" />
                  </SelectTrigger>
                  <SelectContent>
                    {plotShapes.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.plotShape && (
                  <p className="text-destructive text-xs">{errors.plotShape}</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Vastu Parameters Card */}
          <Card className="mb-8 border-border card-glow animate-scale-in">
            <CardHeader className="pb-4">
              <CardTitle className="font-serif text-xl flex items-center gap-2">
                <Compass className="w-5 h-5 text-primary" />
                Vastu Parameters
              </CardTitle>
              <CardDescription className="flex items-center gap-1">
                <Info className="w-3.5 h-3.5" />
                Select the direction for each room/area in your property
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {formFields.map((field) => (
                <div key={field.id} className="space-y-2">
                  <Label htmlFor={field.id} className="font-medium text-foreground flex items-center gap-1.5">
                    <span>{field.icon}</span>
                    {field.label}
                    <span className="text-destructive">*</span>
                  </Label>
                  <p className="text-xs text-muted-foreground -mt-1">{field.description}</p>
                  <Select
                    value={formValues[field.id] || ''}
                    onValueChange={(v) => handleFieldChange(field.id, v)}
                  >
                    <SelectTrigger
                      id={field.id}
                      className={errors[field.id] ? 'border-destructive' : ''}
                    >
                      <SelectValue placeholder="Select direction" />
                    </SelectTrigger>
                    <SelectContent>
                      {field.options.map((opt) => (
                        <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors[field.id] && (
                    <p className="text-destructive text-xs">{errors[field.id]}</p>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="text-center">
            <Button
              type="submit"
              size="lg"
              disabled={isPending}
              className="gold-gradient text-primary-foreground font-semibold px-10 py-4 text-lg rounded-xl hover:opacity-90 transition-all hover:scale-105 border-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {isPending ? (
                <>
                  <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                  Analysing Vastu...
                </>
              ) : (
                <>
                  <Compass className="w-5 h-5 mr-2" />
                  Check Vastu Score
                  <ChevronRight className="w-5 h-5 ml-1" />
                </>
              )}
            </Button>
            <p className="text-muted-foreground text-sm mt-3">
              Your results will be ready in seconds
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
