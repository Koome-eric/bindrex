
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'Workspace name must be at least 2 characters.',
  }),
  description: z.string().optional(),
});

export default function CreateEntityPage() {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      description: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    // This is where you would handle the workspace creation logic.
    // For now, we'll just simulate it.
    toast({
      title: 'Creating workspace...',
      description: `Creating workspace named "${values.name}"...`,
    });

    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: 'Workspace Created',
      description: `Workspace "${values.name}" has been created.`,
    });
    
    form.reset();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Create Workspace</h1>
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>New Workspace Details</CardTitle>
          <CardDescription>
            Give your new workspace a name and an optional description.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Workspace Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Marketing Team" {...field} />
                    </FormControl>
                    <FormDescription>
                      This is the name of your new workspace or entity.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g. A space for all marketing-related documents and collaboration."
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Provide a brief description for this workspace.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit">Create Workspace</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
