import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Grid,
  HStack,
  Input,
  Switch,
  Text,
  Wrap,
  WrapItem,
  Badge,
} from "@chakra-ui/react";

import { generateSlotPreview } from "@/src/lib/helperfunction";

export interface Slot {
  id?: string;
  startTime: string;
  endTime: string;
}

export interface Shift {
  id?: string;
  shiftName?: string;
  startTime: string;
  endTime: string;
  slotDuration: number;
  isActive: boolean;
  slots?: Slot[];
}

interface Props {
  shift: Shift;
  index: number;
  onChange: (
    index: number,
    field: keyof Shift,
    value: string | number | boolean,
  ) => void;
  onDelete: (index: number) => void;
}

export default function ShiftCard({ shift, index, onChange, onDelete }: Props) {
  const generatedSlots = generateSlotPreview(
    shift.startTime,
    shift.endTime,
    shift.slotDuration,
  );

  const hasExistingSlots = shift.slots && shift.slots.length > 0;

  return (
    <Box borderWidth="1px" borderRadius="lg" p={5} bg="white">
      <Grid
        templateColumns={{
          base: "1fr",
          md: "repeat(4, 1fr)",
        }}
        gap={4}
      >
        <FormControl>
          <FormLabel>Shift Name</FormLabel>

          <Input
            value={shift.shiftName ?? ""}
            onChange={(e) => onChange(index, "shiftName", e.target.value)}
          />
        </FormControl>

        <FormControl>
          <FormLabel>Start Time</FormLabel>

          <Input
            type="time"
            value={shift.startTime}
            onChange={(e) => onChange(index, "startTime", e.target.value)}
          />
        </FormControl>

        <FormControl>
          <FormLabel>End Time</FormLabel>

          <Input
            type="time"
            value={shift.endTime}
            onChange={(e) => onChange(index, "endTime", e.target.value)}
          />
        </FormControl>

        <FormControl>
          <FormLabel>Slot Duration</FormLabel>

          <Input
            type="number"
            min={1}
            value={shift.slotDuration}
            onChange={(e) =>
              onChange(index, "slotDuration", Number(e.target.value))
            }
          />
        </FormControl>
      </Grid>

      <HStack mt={5} justify="space-between">
        <HStack>
          <FormLabel mb={0}>Active</FormLabel>

          <Switch
            isChecked={shift.isActive}
            onChange={(e) => onChange(index, "isActive", e.target.checked)}
          />
        </HStack>

        <Button size="sm" colorScheme="red" onClick={() => onDelete(index)}>
          Delete Shift
        </Button>
      </HStack>

      <Box mt={6}>
        <Text fontWeight="semibold" mb={3}>
          Generated Slots
        </Text>

        <Wrap>
          {hasExistingSlots
            ? shift.slots!.map((slot) => (
                <WrapItem key={slot.id ?? `${slot.startTime}-${slot.endTime}`}>
                  <Badge p={2} borderRadius="md" colorScheme="green">
                    {new Date(slot.startTime).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}

                    {" - "}

                    {new Date(slot.endTime).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </Badge>
                </WrapItem>
              ))
            : generatedSlots.map((slot, idx) => (
                <WrapItem key={idx}>
                  <Badge p={2} borderRadius="md" colorScheme="blue">
                    {slot}
                  </Badge>
                </WrapItem>
              ))}
        </Wrap>
      </Box>
    </Box>
  );
}
