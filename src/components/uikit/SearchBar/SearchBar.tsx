import React from 'react';
import { TextField, Autocomplete, InputAdornment, Select, MenuItem, Box } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

const SearchBar: React.FC = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        boxShadow: '0px 4px 8px 0px rgba(145, 158, 171, 1)',
        borderRadius: '8px',
        backgroundColor: 'background.paper',
        '& .MuiOutlinedInput-root': {
          '&:hover fieldset': {
            borderColor: 'transparent',
          },
          '&.Mui-focused fieldset': {
            borderColor: 'transparent',
          },
        },
      }}
    >
      <Select
        defaultValue="locataire"
        variant="outlined"
        size="small"
        IconComponent={ArrowDropDownIcon}
        sx={{
          border: 'none',
          '& .MuiOutlinedInput-notchedOutline': {
            border: 'none',
          },
        }}
      >
        <MenuItem value="locataire">Locataire</MenuItem>
      </Select>
      <Autocomplete
        freeSolo
        options={[]}
        sx={{ flexGrow: 1 }}
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder="Rechercher dans locataire Vincent Portard"
            variant="outlined"
            size="small"
            InputProps={{
              ...params.InputProps,
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                border: 'none',
                '& .MuiOutlinedInput-notchedOutline': {
                  border: 'none',
                },
              },
            }}
          />
        )}
      />
    </Box>
  );
};

export default SearchBar;
